from backend.app.database.connection import SessionLocal
from backend.app.models.security_log import SecurityLog
from backend.app.detection.feature_engineering import build_features


db = SessionLocal()

try:
    logs = (
        db.query(SecurityLog)
        .order_by(SecurityLog.timestamp.asc())
        .all()
    )

    features = build_features(logs)

    print("Number of logs:", len(logs))
    print("Feature shape:", features.shape)
    print()
    print(features.head(10))

finally:
    db.close()