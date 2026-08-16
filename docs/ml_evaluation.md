# AEGIS ML Evaluation

## Detection Model

AEGIS uses Isolation Forest for unsupervised anomaly detection and HDBSCAN for behavioral clustering.

## Threshold Calibration

The Isolation Forest decision score was evaluated across multiple thresholds.

The selected threshold was:

**0.05**

## Independent Test Results

| Metric | Result |
|---|---:|
| Precision | 72.54% |
| Recall | 100.00% |
| F1 Score | 84.09% |
| False Positive Rate | 10.31% |

## Confusion Matrix

| | Predicted Normal | Predicted Anomaly |
|---|---:|---:|
| Actual Normal | 705 | 81 |
| Actual Anomaly | 0 | 214 |

## Interpretation

The selected threshold detected all anomalous events in the independent synthetic evaluation dataset.

The system produced some false positives, which represents a trade-off between detecting threats and limiting unnecessary security alerts.

These results are based on a synthetic evaluation dataset and should not be interpreted as production-world detection accuracy.
