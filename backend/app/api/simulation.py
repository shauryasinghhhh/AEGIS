from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from backend.app.database.connection import get_db
from backend.app.services.event_ingestion import ingest_generated_events


router = APIRouter(
    prefix="/simulation",
    tags=["Simulation"],
)


@router.post("/generate")
def generate_security_events(
    count: int = 100,
    db: Session = Depends(get_db),
):
    inserted_count = ingest_generated_events(
        db=db,
        count=count,
    )

    return {
        "status": "success",
        "events_generated": inserted_count,
    }