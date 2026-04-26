from pydantic import BaseModel, ConfigDict
from enum import Enum
from datetime import datetime
from typing import List, Optional

class RiskLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

class AlertStatus(str, Enum):
    FLAGGED = "FLAGGED"
    APPROVED = "APPROVED"
    UNDER_REVIEW = "UNDER_REVIEW"

# User Schemas
class UserBase(BaseModel):
    id: str
    name: str
    email: str
    risk_score: float = 0.0
    risk_level: str = "Low"
    connections_count: int = 0

class UserCreate(UserBase):
    pass

class User(UserBase):
    updated_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

# Transaction Schemas
class TransactionBase(BaseModel):
    id: str
    user_id: str
    merchant_name: str
    location: str
    amount: float
    currency: str = "USD"
    status: str = "APPROVED"
    risk_score: float = 0.0
    timestamp: datetime

class Transaction(TransactionBase):
    model_config = ConfigDict(from_attributes=True)

# Alert Schemas
class AlertBase(BaseModel):
    user_id: str
    risk_score: float
    risk_level: str
    reason: str
    status: str = "FLAGGED"

class AlertCreate(AlertBase):
    pass

class Alert(AlertBase):
    id: int
    created_at: datetime
    user: Optional[User] = None
    model_config = ConfigDict(from_attributes=True)

# Dashboard Summary
class DashboardStats(BaseModel):
    total_alerts: int
    high_risk_alerts: int
    under_review: int
    avg_risk_score: float
    risk_distribution: dict # { "Low": 50, "Medium": 20, "High": 5 }

# AI Configuration
class AIConfig(BaseModel):
    node_jump: int = 74
    llm_strictness: int = 88
    anomaly_threshold: int = 62

class AIConfigUpdate(BaseModel):
    node_jump: Optional[int] = None
    llm_strictness: Optional[int] = None
    anomaly_threshold: Optional[int] = None
