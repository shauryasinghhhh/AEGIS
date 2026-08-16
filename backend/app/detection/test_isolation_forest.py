from backend.app.detection.isolation_forest import run_detection


results = run_detection()

print("Total logs analyzed:", len(results))
print()

anomalies = [
    result
    for result in results
    if result["is_anomaly"]
]

print("Anomalies detected:", len(anomalies))
print()

for result in anomalies[:10]:
    print(result)