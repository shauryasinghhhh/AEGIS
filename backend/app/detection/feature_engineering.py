import pandas as pd


ACTION_ENCODING = {
    "LOGIN": 0,
    "VPN_LOGIN": 1,
    "FILE_ACCESS": 2,
    "DNS_REQUEST": 3,
    "DATABASE_QUERY": 4,
    "PORT_SCAN": 5,
    "BRUTE_FORCE": 6,
    "LARGE_DATA_TRANSFER": 7,
    "UNAUTHORIZED_ACCESS": 8,
}

STATUS_ENCODING = {
    "SUCCESS": 0,
    "FAILED": 1,
}

SEVERITY_ENCODING = {
    "LOW": 0,
    "MEDIUM": 1,
    "HIGH": 2,
}

SUSPICIOUS_ACTIONS = {
    "PORT_SCAN",
    "BRUTE_FORCE",
    "LARGE_DATA_TRANSFER",
    "UNAUTHORIZED_ACCESS",
}


FEATURE_COLUMNS = [
    "hour",
    "action_encoded",
    "status_encoded",
    "severity_encoded",
    "failed_attempts",
    "device_event_count",
    "user_event_count",
    "destination_count",
    "source_ip_count",
    "suspicious_action",
]


def logs_to_dataframe(logs):
    data = []

    for log in logs:
        data.append(
            {
                "id": log.id,
                "timestamp": log.timestamp,
                "action": log.action,
                "status": log.status,
                "severity": log.severity,
                "user_name": log.user_name,
                "device_id": log.device_id,
                "source_ip": str(log.source_ip),
                "destination_ip": str(log.destination_ip),
            }
        )

    return pd.DataFrame(data)


def build_features(logs):
    df = logs_to_dataframe(logs)

    if df.empty:
        return df

    # Convert timestamp
    df["timestamp"] = pd.to_datetime(df["timestamp"])

    # Basic encoded features
    df["hour"] = df["timestamp"].dt.hour

    df["action_encoded"] = (
        df["action"]
        .map(ACTION_ENCODING)
        .fillna(-1)
    )

    df["status_encoded"] = (
        df["status"]
        .map(STATUS_ENCODING)
        .fillna(-1)
    )

    df["severity_encoded"] = (
        df["severity"]
        .map(SEVERITY_ENCODING)
        .fillna(-1)
    )

    # Behavioral features
    df["failed_attempts"] = (
        df["status"]
        .eq("FAILED")
        .astype(int)
    )

    df["device_event_count"] = (
        df.groupby("device_id")["id"]
        .transform("count")
    )

    df["user_event_count"] = (
        df.groupby("user_name")["id"]
        .transform("count")
    )

    df["destination_count"] = (
        df.groupby("device_id")["destination_ip"]
        .transform("nunique")
    )

    df["source_ip_count"] = (
        df.groupby("user_name")["source_ip"]
        .transform("nunique")
    )

    df["suspicious_action"] = (
        df["action"]
        .isin(SUSPICIOUS_ACTIONS)
        .astype(int)
    )

    features = df[FEATURE_COLUMNS]

    return features