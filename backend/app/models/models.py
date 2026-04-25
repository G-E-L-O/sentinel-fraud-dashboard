from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum
from app.db.session import Base

class RiskLevel(str, enum.Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

class AlertStatus(str, enum.Enum):
    FLAGGED = "FLAGGED"
    APPROVED = "APPROVED"
    UNDER_REVIEW = "UNDER_REVIEW"

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    risk_score = Column(Float, default=0.0)
    risk_level = Column(String, default="Low")
    connections_count = Column(Integer, default=0)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    transactions = relationship("Transaction", back_populates="user")
    alerts = relationship("Alert", back_populates="user")

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    merchant_name = Column(String)
    location = Column(String)
    amount = Column(Float)
    currency = Column(String, default="USD")
    status = Column(String, default="APPROVED")
    risk_score = Column(Float, default=0.0)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="transactions")

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    risk_score = Column(Float)
    risk_level = Column(String)
    reason = Column(String)
    status = Column(String, default="FLAGGED")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="alerts")
