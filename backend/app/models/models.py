from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid as uuid_pkg
from app.database.db import Base

class Lead(Base):
    __tablename__ = 'leads'

    id = Column(Integer, primary_key=True, index=True)
    uuid = Column(String(36), default=lambda: str(uuid_pkg.uuid4()), unique=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    owner_name = Column(String(100), nullable=False)
    business_name = Column(String(100), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(50), nullable=False)
    industry = Column(String(100), nullable=False)
    biggest_problem = Column(Text, nullable=True)
    meeting_time = Column(String(100), nullable=True)
    
    status = Column(String(50), default="pending")  # pending, contacted, scheduled, completed
    source = Column(String(50), default="website")
    ip_address = Column(String(50), nullable=True)
    user_agent = Column(Text, nullable=True)
    
    estimated_hours_saved = Column(String(50), nullable=True)
    automation_score = Column(Integer, nullable=True)
    notes = Column(Text, nullable=True)

    # Relationships
    sessions = relationship("NovaSession", back_populates="lead", cascade="all, delete-orphan")
    consultations = relationship("ConsultationRequest", back_populates="lead", cascade="all, delete-orphan")


class NovaSession(Base):
    __tablename__ = 'nova_sessions'

    session_id = Column(String(36), primary_key=True, default=lambda: str(uuid_pkg.uuid4()), index=True)
    lead_id = Column(Integer, ForeignKey('leads.id', ondelete="SET NULL"), nullable=True)
    started_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)
    
    industry_selected = Column(String(100), nullable=True)
    lead_volume = Column(String(50), nullable=True)
    communication_channels = Column(String(255), nullable=True)
    manual_processes = Column(String(255), nullable=True)
    estimated_hours = Column(String(50), nullable=True)

    automation_score = Column(Integer, nullable=True)
    recommended_services = Column(JSON, nullable=True)  # List of suggested automations
    conversation_json = Column(JSON, default=list)      # Conversation Q&A log structure
    completed = Column(Boolean, default=False)

    # Relationships
    lead = relationship("Lead", back_populates="sessions")


class ConsultationRequest(Base):
    __tablename__ = 'consultation_requests'

    id = Column(Integer, primary_key=True, index=True)
    lead_id = Column(Integer, ForeignKey('leads.id', ondelete="CASCADE"), nullable=False)
    requested_time = Column(String(100), nullable=False)
    status = Column(String(50), default="scheduled")  # scheduled, rescheduled, cancelled, done
    calendar_event = Column(JSON, nullable=True)      # Mock calendar sync info
    assigned_to = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    lead = relationship("Lead", back_populates="consultations")


class AdminUser(Base):
    __tablename__ = 'admin_users'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), default="admin")


class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"

    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String(100), nullable=False, index=True)
    session_id = Column(String(36), ForeignKey("nova_sessions.session_id", ondelete="SET NULL"), nullable=True)
    lead_id = Column(Integer, ForeignKey("leads.id", ondelete="SET NULL"), nullable=True)
    industry = Column(String(100), nullable=True)
    payload = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
