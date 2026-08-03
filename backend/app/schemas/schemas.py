from datetime import datetime
import re
from typing import Any, Dict, List, Literal, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


ALLOWED_INDUSTRIES = {
    "Restaurant", "Clinic", "Gym", "Salon", "Real Estate", "Coaching",
    "CA Firm", "Repair Shop", "Local Store", "Other",
}
PHONE_PATTERN = re.compile(r"^[0-9+() .-]{6,50}$")


class Schema(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class LeadCreate(Schema):
    owner_name: str = Field(min_length=2, max_length=100)
    business_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=50)
    industry: str = Field(min_length=2, max_length=100)
    biggest_problem: str = Field(min_length=5, max_length=2000)
    meeting_time: str = Field(min_length=2, max_length=100)
    session_id: Optional[str] = None
    source: str = Field(default="website", max_length=50)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        if not PHONE_PATTERN.fullmatch(value.strip()):
            raise ValueError("Phone number contains unsupported characters")
        return value.strip()

    @field_validator("industry")
    @classmethod
    def validate_industry(cls, value: str) -> str:
        if value not in ALLOWED_INDUSTRIES:
            raise ValueError("Please select a supported industry")
        return value


class LeadRead(Schema):
    id: int
    uuid: str
    owner_name: str
    business_name: str
    email: str
    phone: str
    industry: str
    biggest_problem: Optional[str]
    meeting_time: Optional[str]
    status: str
    source: str
    ip_address: Optional[str]
    user_agent: Optional[str]
    estimated_hours_saved: Optional[str]
    automation_score: Optional[int]
    created_at: datetime
    updated_at: datetime


class NovaSessionCreateResponse(Schema):
    session_id: str
    question_id: str
    question_text: str
    choices: List[str]


class NovaAnswerRequest(Schema):
    session_id: str
    question_id: Literal["sector", "volume", "channels", "manualReply", "manualBook"]
    selected_answer: str = Field(min_length=1, max_length=100)


class NovaAnswerResponse(Schema):
    session_id: str
    next_question_id: Optional[str] = None
    next_question_text: Optional[str] = None
    choices: List[str] = Field(default_factory=list)
    estimated_hours: Optional[str] = None
    automation_score: Optional[int] = None
    recommended_services: List[str] = Field(default_factory=list)
    priority_level: Optional[str] = None
    completed: bool


class NovaFinishRequest(Schema):
    session_id: str


class NovaFinishResponse(Schema):
    session_id: str
    automation_score: int
    estimated_hours_saved: str
    recommended_systems: List[str]
    priority_level: str


class NovaSessionRead(Schema):
    session_id: str
    lead_id: Optional[int]
    started_at: datetime
    completed_at: Optional[datetime]
    industry_selected: Optional[str]
    lead_volume: Optional[str]
    communication_channels: Optional[str]
    manual_processes: Optional[str]
    estimated_hours: Optional[str]
    automation_score: Optional[int]
    recommended_services: Optional[Any]
    conversation_json: List[Any]
    completed: bool


class ConsultationRead(Schema):
    id: int
    lead_id: int
    requested_time: str
    status: str
    calendar_event: Optional[Any]
    assigned_to: Optional[str]
    created_at: datetime


class ConsultationStatusUpdate(Schema):
    id: int
    status: Literal["scheduled", "rescheduled", "cancelled", "done"]


class LeadBookingResponse(Schema):
    status: Literal["success"]
    lead_id: int
    consultation_id: int
    message: str


class DashboardStatistics(Schema):
    total_visitors: int
    total_leads: int
    nova_started: int
    nova_completed: int
    consultation_submitted: int
    conversion_rate: float
    average_automation_score: float
    average_hours_saved: float
    industry_breakdown: Dict[str, int]
    most_requested_service: Optional[str]


class ApiMessage(Schema):
    status: str
    id: int
    message: Optional[str] = None


class AnalyticsEventRead(Schema):
    id: int
    event_type: str
    session_id: Optional[str]
    lead_id: Optional[int]
    industry: Optional[str]
    payload: Optional[Dict[str, Any]]
    created_at: datetime
