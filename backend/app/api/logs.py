from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from backend.app.database.connection import get_db
from backend.app.models.security_log import SecurityLog
from backend.app.schemas.security_log import (
    SecurityLogCreate,
    SecurityLogResponse,
)


router = APIRouter(
    prefix="/logs",
    tags=["Security Logs"],
)


@router.post(
    "",
    response_model=SecurityLogResponse,
    status_code=201,
)
def create_security_log(
    log: SecurityLogCreate,
    db: Session = Depends(get_db),
):
    db_log = SecurityLog(**log.model_dump())

    db.add(db_log)
    db.commit()
    db.refresh(db_log)

    return db_log


@router.get(
    "",
    response_model=list[SecurityLogResponse],
)
def get_security_logs(
    severity: str | None = None,
    device_id: str | None = None,
    status: str | None = None,
    limit: int = Query(default=50, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
):
    query = db.query(SecurityLog)

    if severity:
        query = query.filter(
            SecurityLog.severity == severity
        )

    if device_id:
        query = query.filter(
            SecurityLog.device_id == device_id
        )

    if status:
        query = query.filter(
            SecurityLog.status == status
        )

    logs = (
        query
        .order_by(SecurityLog.timestamp.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return logs
