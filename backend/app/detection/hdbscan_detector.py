import hdbscan

from backend.app.detection.feature_engineering import build_features
from backend.app.database.connection import SessionLocal
from backend.app.models.security_log import SecurityLog


def detect_clusters(logs):
    features = build_features(logs)

    if features.empty:
        return []

    # HDBSCAN works better when features are normalized.
    clusterer = hdbscan.HDBSCAN(
        min_cluster_size=5,
        min_samples=3,
        metric="euclidean",
        cluster_selection_method="eom",
    )

    labels = clusterer.fit_predict(features)

    # HDBSCAN gives membership strength for each point.
    probabilities = clusterer.probabilities_

    results = []

    for log, label, probability in zip(
        logs,
        labels,
        probabilities,
    ):
        # HDBSCAN uses -1 for noise/outliers.
        is_noise = bool(label == -1)

        if is_noise:
            cluster_risk = 30
        elif probability < 0.50:
            cluster_risk = 15
        else:
            cluster_risk = 0

        results.append(
            {
                "log_id": log.id,
                "action": log.action,
                "device_id": log.device_id,
                "cluster": int(label),
                "cluster_probability": float(probability),
                "is_noise": is_noise,
                "cluster_risk": cluster_risk,
            }
        )

    return results


def run_hdbscan():
    db = SessionLocal()

    try:
        logs = (
            db.query(SecurityLog)
            .order_by(SecurityLog.timestamp.asc())
            .all()
        )

        return detect_clusters(logs)

    finally:
        db.close()