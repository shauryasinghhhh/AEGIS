ACTION_RISK = {
    "LOGIN": 5,
    "VPN_LOGIN": 5,
    "FILE_ACCESS": 10,
    "DNS_REQUEST": 5,
    "DATABASE_QUERY": 15,
    "PORT_SCAN": 30,
    "BRUTE_FORCE": 35,
    "LARGE_DATA_TRANSFER": 40,
    "UNAUTHORIZED_ACCESS": 45,
}

SEVERITY_RISK = {
    "LOW": 5,
    "MEDIUM": 15,
    "HIGH": 25,
}


def calculate_risk(
    action: str,
    severity: str,
    is_anomaly: bool,
    anomaly_score: float,
    is_noise: bool = False,
    cluster_risk: int = 0,
) -> dict:

    action_risk = ACTION_RISK.get(action, 10)
    severity_risk = SEVERITY_RISK.get(severity, 10)

    # Isolation Forest contribution
    anomaly_risk = max(
        0,
        min(
            20,
            int((0.5 - anomaly_score) * 40)
        )
    )

    anomaly_bonus = 10 if is_anomaly else 0

    # HDBSCAN contribution
    hdbscan_risk = cluster_risk if is_noise else 0

    # Final combined score
    risk_score = (
        action_risk
        + severity_risk
        + anomaly_risk
        + anomaly_bonus
        + hdbscan_risk
    )

    risk_score = max(0, min(100, risk_score))

    if risk_score >= 80:
        risk_level = "CRITICAL"
    elif risk_score >= 60:
        risk_level = "HIGH"
    elif risk_score >= 30:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "action_risk": action_risk,
        "severity_risk": severity_risk,
        "anomaly_risk": anomaly_risk,
        "anomaly_bonus": anomaly_bonus,
        "hdbscan_risk": hdbscan_risk,
    }