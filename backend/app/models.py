from datetime import datetime

from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    region = Column(String, nullable=True)

    games = relationship("GameResult", back_populates="patient")
    routines = relationship("Routine", back_populates="patient")
    alerts = relationship("Alert", back_populates="patient")


class GameResult(Base):
    __tablename__ = "game_results"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)

    game_type = Column(String, nullable=False)
    score = Column(Float, nullable=False)
    accuracy = Column(Float, nullable=False)
    difficulty = Column(String, nullable=True)
    played_at = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="games")


class Routine(Base):
    __tablename__ = "routines"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)

    title = Column(String, nullable=False)
    routine_type = Column(String, nullable=False)
    scheduled_time = Column(String, nullable=True)
    status = Column(String, default="pending")

    patient = relationship("Patient", back_populates="routines")


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)

    alert_type = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    severity = Column(String, default="normal")
    created_at = Column(DateTime, default=datetime.utcnow)
    is_read = Column(Integer, default=0)

    patient = relationship("Patient", back_populates="alerts")