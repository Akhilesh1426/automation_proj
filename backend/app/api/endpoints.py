from collections import Counter
from datetime import datetime
import re
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Request, status
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.models import models
from app.schemas import schemas
from app.services.analytics import record_event
from app.services.email import send_consultation_emails
from app.services.scoring import calculate_score

router = APIRouter(tags=["automation-platform"])
limiter = Limiter(key_func=get_remote_address)

QUESTIONNAIRE = {
    "sector": {
        "text": "What type of business do you run?",
        "choices": ["Restaurant", "Clinic", "Gym", "Salon", "Other"],
        "next": "volume",
    },
    "volume": {
        "text": "About how many customer inquiries do you receive weekly?",
        "choices": ["Under 20", "20 to 50", "50+"],
        "next": "channels",
    },
    "channels": {
        "text": "Which channel receives the most first contacts?",
        "choices": ["WhatsApp", "Instagram", "Phone Calls", "Facebook / Web"],
        "next": "manualReply",
    },
    "manualReply": {
        "text": "Do you manually reply to those initial messages?",
        "choices": ["Yes, manually", "No, we utilize templates"],
        "next": "manualBook",
    },
    "manualBook": {
        "text": "How are appointments, reservations, or bookings coordinated?",
        "choices": ["Manually back-and-forth", "We use standard link scheduling"],
        "next": None,
    },
}


def get_session_or_404(db: Session, session_id: str) -> models.NovaSession:
    session = db.get(models.NovaSession, session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Nova session not found")
    return session


def calculate_session_report(session: models.NovaSession) -> dict:
    manual_processes = session.manual_processes or ""
    return calculate_score(
        industry=session.industry_selected or "Other",
        volume=session.lead_volume or "Under 20",
        manual_reply=manual_processes,
        manual_book=manual_processes,
    )


@router.post("/new-session", response_model=schemas.NovaSessionCreateResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/minute")
def create_new_session(request: Request, db: Session = Depends(get_db)):
    first_question = QUESTIONNAIRE["sector"]
    session = models.NovaSession(
        completed=False,
        conversation_json=[{"sender": "bot", "text": first_question["text"]}],
    )
    db.add(session)
    db.flush()
    record_event(db, "nova_started", session_id=session.session_id)
    db.commit()
    return {
        "session_id": session.session_id,
        "question_id": "sector",
        "question_text": first_question["text"],
        "choices": first_question["choices"],
    }


@router.post("/nova/answer", response_model=schemas.NovaAnswerResponse)
@limiter.limit("30/minute")
def answer_nova_question(request: Request, payload: schemas.NovaAnswerRequest, db: Session = Depends(get_db)):
    session = get_session_or_404(db, payload.session_id)
    if session.completed:
        raise HTTPException(status_code=409, detail="This Nova session is already complete")

    question = QUESTIONNAIRE[payload.question_id]
    if payload.selected_answer not in question["choices"]:
        raise HTTPException(status_code=422, detail="Answer is not valid for this question")

    conversation = list(session.conversation_json or [])
    conversation.append({"sender": "user", "text": payload.selected_answer})
    if payload.question_id == "sector":
        session.industry_selected = payload.selected_answer
    elif payload.question_id == "volume":
        session.lead_volume = payload.selected_answer
    elif payload.question_id == "channels":
        session.communication_channels = payload.selected_answer
    elif payload.question_id == "manualReply":
        session.manual_processes = f"Replies: {payload.selected_answer}"
    else:
        session.manual_processes = f"{session.manual_processes or ''}; Booking: {payload.selected_answer}".strip("; ")

    next_question_id = question["next"]
    response = {
        "session_id": session.session_id,
        "next_question_id": next_question_id,
        "next_question_text": None,
        "choices": [],
        "estimated_hours": None,
        "automation_score": None,
        "recommended_services": [],
        "priority_level": None,
        "completed": False,
    }
    if next_question_id:
        next_question = QUESTIONNAIRE[next_question_id]
        conversation.append({"sender": "bot", "text": next_question["text"]})
        response.update(
            next_question_text=next_question["text"], choices=next_question["choices"]
        )
    else:
        report = calculate_session_report(session)
        session.completed = True
        session.completed_at = datetime.utcnow()
        session.automation_score = report["automation_score"]
        session.estimated_hours = report["estimated_hours_saved"]
        session.recommended_services = report["suggested_automations"]
        conversation.append({"sender": "bot", "text": "Analysis completed. Your automation report is ready."})
        record_event(
            db,
            "nova_completed",
            session_id=session.session_id,
            industry=session.industry_selected,
            payload={"automation_score": session.automation_score},
        )
        response.update(
            estimated_hours=session.estimated_hours,
            automation_score=session.automation_score,
            recommended_services=session.recommended_services,
            priority_level=report["priority_level"],
            completed=True,
        )
    session.conversation_json = conversation
    db.commit()
    return response


@router.post("/nova/finish", response_model=schemas.NovaFinishResponse)
def finish_nova_session(payload: schemas.NovaFinishRequest, db: Session = Depends(get_db)):
    session = get_session_or_404(db, payload.session_id)
    if not session.completed:
        raise HTTPException(status_code=409, detail="Complete all Nova questions before requesting a report")
    report = calculate_session_report(session)
    return {
        "session_id": session.session_id,
        "automation_score": session.automation_score or report["automation_score"],
        "estimated_hours_saved": session.estimated_hours or report["estimated_hours_saved"],
        "recommended_systems": session.recommended_services or report["suggested_automations"],
        "priority_level": report["priority_level"],
    }


@router.post("/leads/book", response_model=schemas.LeadBookingResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def book_consultation(payload: schemas.LeadCreate, request: Request, db: Session = Depends(get_db)):
    nova_session = None
    if payload.session_id:
        nova_session = get_session_or_404(db, payload.session_id)

    report = calculate_session_report(nova_session) if nova_session else calculate_score(
        payload.industry, "20 to 50", "Yes, manually", "Manually back-and-forth"
    )
    lead = models.Lead(
        owner_name=payload.owner_name,
        business_name=payload.business_name,
        email=str(payload.email),
        phone=payload.phone,
        industry=payload.industry,
        biggest_problem=payload.biggest_problem,
        meeting_time=payload.meeting_time,
        source=payload.source,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
        automation_score=nova_session.automation_score if nova_session and nova_session.automation_score else report["automation_score"],
        estimated_hours_saved=nova_session.estimated_hours if nova_session and nova_session.estimated_hours else report["estimated_hours_saved"],
    )
    db.add(lead)
    db.flush()
    if nova_session:
        nova_session.lead_id = lead.id
    consultation = models.ConsultationRequest(
        lead_id=lead.id,
        requested_time=payload.meeting_time,
        calendar_event={"summary": f"Audit: {lead.business_name}", "time_preference": payload.meeting_time},
    )
    db.add(consultation)
    db.flush()
    record_event(db, "consultation_submitted", session_id=payload.session_id, lead_id=lead.id, industry=lead.industry)
    db.commit()
    send_consultation_emails(lead=lead, session=nova_session)
    return {"status": "success", "lead_id": lead.id, "consultation_id": consultation.id, "message": "Consultation call recorded successfully."}


@router.get("/leads", response_model=List[schemas.LeadRead])
def get_all_leads(db: Session = Depends(get_db)):
    return db.query(models.Lead).order_by(models.Lead.created_at.desc()).all()


@router.get("/leads/{lead_id}", response_model=schemas.LeadRead)
def get_lead_by_id(lead_id: int, db: Session = Depends(get_db)):
    lead = db.get(models.Lead, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead


@router.get("/consultations", response_model=List[schemas.ConsultationRead])
def get_all_consultations(db: Session = Depends(get_db)):
    return db.query(models.ConsultationRequest).order_by(models.ConsultationRequest.created_at.desc()).all()


@router.patch("/consultation/status", response_model=schemas.ApiMessage)
def update_consultation_status(payload: schemas.ConsultationStatusUpdate, db: Session = Depends(get_db)):
    consultation = db.get(models.ConsultationRequest, payload.id)
    if not consultation:
        raise HTTPException(status_code=404, detail="Consultation slot not found")
    consultation.status = payload.status
    db.commit()
    return {"status": "updated", "id": consultation.id, "message": f"Status set to {consultation.status}"}


@router.delete("/lead/{lead_id}", response_model=schemas.ApiMessage)
def delete_lead_by_id(lead_id: int, db: Session = Depends(get_db)):
    lead = db.get(models.Lead, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    db.delete(lead)
    db.commit()
    return {"status": "deleted", "id": lead_id}


@router.get("/statistics", response_model=schemas.DashboardStatistics)
def get_aggregates_stats(db: Session = Depends(get_db)):
    sessions = db.query(models.NovaSession).all()
    leads = db.query(models.Lead).all()
    service_counts = Counter(service for session in sessions for service in (session.recommended_services or []))
    hours = []
    for lead in leads:
        match = re.search(r"\d+(?:\.\d+)?", lead.estimated_hours_saved or "")
        if match:
            hours.append(float(match.group()))
    total_visitors = len(sessions)
    return {
        "total_visitors": total_visitors,
        "total_leads": len(leads),
        "nova_started": total_visitors,
        "nova_completed": sum(1 for session in sessions if session.completed),
        "consultation_submitted": db.query(models.ConsultationRequest).count(),
        "conversion_rate": round((len(leads) / total_visitors) * 100, 1) if total_visitors else 0.0,
        "average_automation_score": round(float(db.query(func.avg(models.Lead.automation_score)).scalar() or 0), 1),
        "average_hours_saved": round(sum(hours) / len(hours), 1) if hours else 0.0,
        "industry_breakdown": dict(Counter(lead.industry for lead in leads)),
        "most_requested_service": service_counts.most_common(1)[0][0] if service_counts else None,
    }
