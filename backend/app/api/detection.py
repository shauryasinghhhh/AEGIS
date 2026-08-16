from fastapi import APIRouter

from backend.app.config import ML_THRESHOLD
from backend.app.detection.feature_engineering import FEATURE_COLUMNS
from backend.app.detection.isolation_forest import run_detection


router = APIRouter(
    prefix="/detect",
    tags=["Detection"],
)


@router.get("")
def detect_security_threats():
    results = run_detection()

    anomalies = [
        result
        for result in results
        if result["is_anomaly"]
    ]

    critical = [
        result
        for result in results
        if result["risk_level"] == "CRITICAL"
    ]

    high = [
        result
        for result in results
        if result["risk_level"] == "HIGH"
    ]

    medium = [
        result
        for result in results
        if result["risk_level"] == "MEDIUM"
    ]

    low = [
        result
        for result in results
        if result["risk_level"] == "LOW"
    ]

    return {
        "status": "success",

        "total_logs": len(results),

        "anomalies_detected": len(anomalies),

        "risk_summary": {
            "critical": len(critical),
            "high": len(high),
            "medium": len(medium),
            "low": len(low),
        },

        "ml": {
            "model": "Isolation Forest",
            "n_estimators": 300,
            "contamination": 0.10,
            "threshold": ML_THRESHOLD,
            "features": len(FEATURE_COLUMNS),
            "clustering": "HDBSCAN",
        },

        "detections": anomalies,
}