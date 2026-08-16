from backend.app.detection.hdbscan_detector import run_hdbscan


results = run_hdbscan()

print("Total logs analyzed:", len(results))
print()

noise = [
    result
    for result in results
    if result["is_noise"]
]

print("Noise / outliers detected:", len(noise))
print()

for result in noise[:15]:
    print(result)