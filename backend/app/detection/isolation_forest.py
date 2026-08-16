from sklearn.ensemble import IsolationForest

from backend.app.detection.feature_engineering import build_features
from backend.app.detection.hdbscan_detector import detect_clusters
from backend.app.detection.risk_engine import calculate_risk
from backend.app.database.connection import SessionLocal
from backend.app.models.security_log import SecurityLog
from backend.app.config import ML_THRESHOLD





def detect_anomalies(logs):

    features = build_features(logs)

    if features.empty:
        return []

    # -----------------------------
    # Isolation Forest
    # -----------------------------

    ML_THRESHOLD = 0.05

    model = IsolationForest(
        n_estimators=300,
        contamination=0.10,
        random_state=42,
    )

    model.fit(features)

    scores = model.decision_function(features)

    # -----------------------------
    # HDBSCAN
    # -----------------------------

    cluster_results = detect_clusters(logs)

    cluster_map = {
        result["log_id"]: result
        for result in cluster_results
    }

    results = []

    # -----------------------------
    # Combine both models
    # -----------------------------

    for log, score in zip(
    logs,
    scores,
):

        is_anomaly = bool(score < ML_THRESHOLD)

        cluster = cluster_map.get(
            log.id,
            {}
        )

        is_noise = cluster.get(
            "is_noise",
            False
        )

        cluster_risk = cluster.get(
            "cluster_risk",
            0
        )

        risk = calculate_risk(
            action=log.action,
            severity=log.severity,
            is_anomaly=is_anomaly,
            anomaly_score=float(score),
            is_noise=is_noise,
            cluster_risk=cluster_risk,
        )

        results.append(
            {
                "log_id": log.id,
                "action": log.action,
                "device_id": log.device_id,
                "severity": log.severity,

                # Isolation Forest
                "is_anomaly": is_anomaly,
                "anomaly_score": float(score),

                # HDBSCAN
                "cluster": cluster.get(
                    "cluster",
                    -1
                ),
                "cluster_probability": cluster.get(
                    "cluster_probability",
                    0.0
                ),
                "is_noise": is_noise,

                # Final risk
                **risk,
            }
        )

    return results


def run_detection():

    db = SessionLocal()

    try:

        logs = (
            db.query(SecurityLog)
            .order_by(
                SecurityLog.timestamp.asc()
            )
            .all()
        )

        return detect_anomalies(logs)

    finally:
        db.close()