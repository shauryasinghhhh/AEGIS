import random
from datetime import datetime, timezone


USERS = [
    "Alice",
    "Bob",
    "Charlie",
    "David",
    "Emma",
]

DEVICES = [
    "Laptop-01",
    "Laptop-02",
    "Laptop-03",
    "Laptop-04",
    "Laptop-05",
]

NORMAL_ACTIONS = [
    "LOGIN",
    "VPN_LOGIN",
    "FILE_ACCESS",
    "DNS_REQUEST",
    "DATABASE_QUERY",
]

SUSPICIOUS_ACTIONS = [
    "PORT_SCAN",
    "BRUTE_FORCE",
    "LARGE_DATA_TRANSFER",
    "UNAUTHORIZED_ACCESS",
]


def generate_normal_event():
    user = random.choice(USERS)
    device = random.choice(DEVICES)

    return {
        "timestamp": datetime.now(timezone.utc),
        "user_name": user,
        "device_id": device,
        "source_ip": f"192.168.1.{random.randint(10, 250)}",
        "destination_ip": f"10.0.0.{random.randint(10, 50)}",
        "action": random.choice(NORMAL_ACTIONS),
        "status": "SUCCESS",
        "severity": "LOW",
        "message": "Normal network activity",
    }


def generate_suspicious_event():
    user = random.choice(USERS)
    device = random.choice(DEVICES)

    return {
        "timestamp": datetime.now(timezone.utc),
        "user_name": user,
        "device_id": device,
        "source_ip": f"185.10.{random.randint(1, 250)}.{random.randint(1, 250)}",
        "destination_ip": f"10.0.0.{random.randint(10, 50)}",
        "action": random.choice(SUSPICIOUS_ACTIONS),
        "status": "FAILED",
        "severity": "HIGH",
        "message": "Suspicious network activity detected",
    }


def generate_events(count: int = 100):
    events = []

    for _ in range(count):
        if random.random() < 0.9:
            events.append(generate_normal_event())
        else:
            events.append(generate_suspicious_event())

    return events