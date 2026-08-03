from typing import Any, Optional

from sqlalchemy.orm import Session

from app.models.models import AnalyticsEvent


def record_event(
    db: Session,
    event_type: str,
    *,
    session_id: Optional[str] = None,
    lead_id: Optional[int] = None,
    industry: Optional[str] = None,
    payload: Optional[dict[str, Any]] = None,
) -> None:
    """Record product events without making the primary request fragile."""
    db.add(
        AnalyticsEvent(
            event_type=event_type,
            session_id=session_id,
            lead_id=lead_id,
            industry=industry,
            payload=payload,
        )
    )
