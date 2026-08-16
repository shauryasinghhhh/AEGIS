import random

from sklearn.ensemble import IsolationForest
from sklearn.metrics import (
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
)

from backend.app.detection.event_generator import (
    generate_normal_event,
    generate_suspicious_event,
)
from backend.app.detection.feature_engineering import build_features


class EvaluationLog:
    def __init__(self, log_id, event):
        self.id = log_id
        self.timestamp = event["timestamp"]
        self.action = event["action"]
        self.status = event["status"]
        self.severity = event["severity"]
        self.user_name = event["user_name"]
        self.device_id = event["device_id"]
        self.source_ip = event["source_ip"]
        self.destination_ip = event["destination_ip"]


# def create_evaluation_dataset(count=1000):
#     random.seed(42)

#     logs = []
#     labels = []

#     for i in range(count):

#         scenario = random.random()

#         # Normal behavior
#         if scenario < 0.70:
#             event = generate_normal_event()
#             label = 0

#         # Clearly suspicious behavior
#         elif scenario < 0.80:
#             event = generate_suspicious_event()
#             label = 1

#         # Normal action but unusual behavior
#         elif scenario < 0.90:
#             event = generate_normal_event()

#             event["status"] = "FAILED"
#             event["severity"] = "HIGH"
#             event["source_ip"] = "185.10.10.10"

#             label = 1

#         # Suspicious action but otherwise normal behavior
#         else:
#             event = generate_suspicious_event()

#             event["status"] = "SUCCESS"
#             event["severity"] = "LOW"
#             event["source_ip"] = "192.168.1.50"

#             label = 0

#         logs.append(
#             EvaluationLog(i + 1, event)
#         )

#         labels.append(label)

#     return logs, labels
def create_evaluation_dataset(count=1000, seed=42):
    random.seed(seed)

    logs = []
    labels = []

    for i in range(count):

        scenario = random.random()

        if scenario < 0.70:
            event = generate_normal_event()
            label = 0

        elif scenario < 0.80:
            event = generate_suspicious_event()
            label = 1

        elif scenario < 0.90:
            event = generate_normal_event()

            event["status"] = "FAILED"
            event["severity"] = "HIGH"
            event["source_ip"] = "185.10.10.10"

            label = 1

        else:
            event = generate_suspicious_event()

            event["status"] = "SUCCESS"
            event["severity"] = "LOW"
            event["source_ip"] = "192.168.1.50"

            label = 0

        logs.append(
            EvaluationLog(i + 1, event)
        )

        labels.append(label)

    return logs, labels

# def run_evaluation(count=1000):

#     logs, y_true = create_evaluation_dataset(count)

#     features = build_features(logs)

#     model = IsolationForest(
#     n_estimators=300,
#     contamination=0.10,
#     random_state=42,
# )

#     model.fit(features)

#     scores = model.decision_function(features)  

#     thresholds = [
#         -0.15,
#         -0.10,
#         -0.05,
#         0.00,
#         0.05,
#         0.10,
#     ]

#     for threshold in thresholds:

#         y_pred = [
#             1 if score < threshold else 0
#             for score in scores
#         ]

#         precision = precision_score(
#             y_true,
#             y_pred,
#             zero_division=0,
#         )

#         recall = recall_score(
#             y_true,
#             y_pred,
#             zero_division=0,
#         )

#         f1 = f1_score(
#             y_true,
#             y_pred,
#             zero_division=0,
#         )

#         tn, fp, fn, tp = confusion_matrix(
#             y_true,
#             y_pred,
#             labels=[0, 1],
#         ).ravel()

#         fpr = (
#             fp / (fp + tn)
#             if (fp + tn) > 0
#             else 0
#         )

#         print(
#             f"Threshold: {threshold:>5} | "
#             f"Precision: {precision:.4f} | "
#             f"Recall: {recall:.4f} | "
#             f"F1: {f1:.4f} | "
#             f"FPR: {fpr:.4f}"
#         )
def run_evaluation(count=1000):

    # Calibration dataset
    calibration_logs, calibration_labels = (
        create_evaluation_dataset(
            count,
            seed=42,
        )
    )

    calibration_features = build_features(
        calibration_logs
    )

    model = IsolationForest(
        n_estimators=300,
        contamination=0.10,
        random_state=42,
    )

    model.fit(calibration_features)

    calibration_scores = model.decision_function(
        calibration_features
    )

    # Choose threshold
    threshold = 0.05

    calibration_predictions = [
        1 if score < threshold else 0
        for score in calibration_scores
    ]

    calibration_f1 = f1_score(
        calibration_labels,
        calibration_predictions,
        zero_division=0,
    )

    # Independent test dataset
    test_logs, test_labels = (
        create_evaluation_dataset(
            count,
            seed=123,
        )
    )

    test_features = build_features(test_logs)

    test_scores = model.decision_function(
        test_features
    )

    test_predictions = [
        1 if score < threshold else 0
        for score in test_scores
    ]

    precision = precision_score(
        test_labels,
        test_predictions,
        zero_division=0,
    )

    recall = recall_score(
        test_labels,
        test_predictions,
        zero_division=0,
    )

    f1 = f1_score(
        test_labels,
        test_predictions,
        zero_division=0,
    )

    tn, fp, fn, tp = confusion_matrix(
        test_labels,
        test_predictions,
        labels=[0, 1],
    ).ravel()

    fpr = (
        fp / (fp + tn)
        if (fp + tn) > 0
        else 0
    )

    print("\nAEGIS Independent Evaluation")
    print("----------------------------")
    print(f"Threshold: {threshold}")
    print(f"Calibration F1: {calibration_f1:.4f}")
    print(f"Test Precision: {precision:.4f}")
    print(f"Test Recall: {recall:.4f}")
    print(f"Test F1: {f1:.4f}")
    print(f"Test FPR: {fpr:.4f}")

    print("\nConfusion Matrix:")
    print({
        "true_negative": int(tn),
        "false_positive": int(fp),
        "false_negative": int(fn),
        "true_positive": int(tp),
    })

    

if __name__ == "__main__":
    print("\nAEGIS ML Threshold Evaluation")
    print("------------------------------")
    run_evaluation(1000)