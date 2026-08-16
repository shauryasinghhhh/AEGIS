from datetime import datetime

from pydantic import BaseModel, ConfigDict


class SecurityLogCreate(BaseModel):
    timestamp: datetime
    user_name: str | None = None
    device_id: str | None = None
    source_ip: str | None = None
    destination_ip: str | None = None
    action: str
    status: str | None = None
    severity: str | None = None
    message: str | None = None


class SecurityLogResponse(SecurityLogCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)