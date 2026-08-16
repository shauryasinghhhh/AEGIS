from sqlalchemy.orm import Session

from backend.app.detection.event_generator import generate_events
from backend.app.models.security_log import SecurityLog


def ingest_generated_events(
    db: Session,
    count: int = 100,
) -> int:
    events = generate_events(count)

    security_logs = [
        SecurityLog(**event)
        for event in events
    ]

    db.add_all(security_logs)
    db.commit()

    return len(security_logs)