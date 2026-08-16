import { useEffect, useState } from "react";

function Threats({ onBack }) {
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedThreat, setSelectedThreat] = useState(null);

  const fetchThreats = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/detect"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch threats");
      }

      const data = await response.json();

      setDetections(data.detections || []);
    } catch (err) {
      console.error("Threat fetch error:", err);
      setError("Unable to load threat intelligence.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchThreats();
  }, []);

  const getRiskColor = (level) => {
    switch (level) {
      case "CRITICAL":
        return "text-red-400";
      case "HIGH":
        return "text-orange-400";
      case "MEDIUM":
        return "text-yellow-400";
      default:
        return "text-emerald-400";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-sm text-cyan-400">
          Loading threat intelligence...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <div className="text-sm text-red-400">
          {error}
        </div>

        <button
          onClick={fetchThreats}
          className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06]"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] p-5 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

        <div>
          <button
            onClick={onBack}
            className="mb-4 text-sm text-slate-500 transition hover:text-cyan-400"
          >
            ← Back to Dashboard
          </button>

          <div className="text-xs font-semibold tracking-wider text-cyan-400">
            THREAT INTELLIGENCE
          </div>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Threat Intelligence
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            AI-powered security threat detection and explainable risk analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={fetchThreats}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition hover:bg-white/[0.06]"
          >
            ↻ Refresh
          </button>

          <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-5 py-3">
            <div className="text-xs text-slate-500">
              Threats Detected
            </div>

            <div className="text-2xl font-semibold text-red-400">
              {detections.length}
            </div>
          </div>

        </div>

      </div>

      {/* THREAT CARDS */}
      <div className="grid gap-4">

        {detections.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-10 text-center text-sm text-slate-500">
            No threats detected.
          </div>
        ) : (
          detections.map((threat) => (
            <button
              key={`${threat.log_id}-${threat.action}`}
              onClick={() => setSelectedThreat(threat)}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-left transition hover:border-cyan-400/30 hover:bg-white/[0.04]"
            >

              {/* TOP */}
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-400/20 bg-red-400/10 text-red-400">
                    ⚠
                  </div>

                  <div>
                    <div className="font-semibold text-white">
                      {threat.action}
                    </div>

                    <div className="mt-1 text-sm text-slate-500">
                      {threat.device_id}
                    </div>
                  </div>

                </div>

                <div className="text-left md:text-right">

                  <div
                    className={`text-xs font-semibold ${getRiskColor(
                      threat.risk_level
                    )}`}
                  >
                    {threat.risk_level}
                  </div>

                  <div className="text-2xl font-semibold text-white">
                    {threat.risk_score}
                  </div>

                  <div className="text-xs text-slate-600">
                    Risk Score
                  </div>

                </div>

              </div>

              {/* METRICS */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/5 pt-4 md:grid-cols-4">

                <div>
                  <div className="text-xs text-slate-600">
                    Severity
                  </div>

                  <div className="mt-1 text-sm text-slate-300">
                    {threat.severity}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-600">
                    Anomaly
                  </div>

                  <div className="mt-1 text-sm text-slate-300">
                    {threat.is_anomaly ? "Detected" : "Normal"}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-600">
                    Cluster
                  </div>

                  <div className="mt-1 text-sm text-slate-300">
                    {threat.is_noise
                      ? "HDBSCAN Noise"
                      : `Cluster ${threat.cluster}`}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-600">
                    Anomaly Score
                  </div>

                  <div className="mt-1 text-sm text-slate-300">
                    {typeof threat.anomaly_score === "number"
                      ? threat.anomaly_score.toFixed(3)
                      : "—"}
                  </div>
                </div>

              </div>

              {/* EXPLANATION */}
              <div className="mt-4 rounded-xl border border-white/5 bg-black/10 px-4 py-3">

                <div className="mb-2 text-[10px] font-semibold tracking-wider text-slate-600">
                  DETECTION SIGNALS
                </div>

                <div className="flex flex-wrap gap-2">

                  {threat.action_risk > 0 && (
                    <span className="rounded-full bg-orange-400/10 px-2.5 py-1 text-[11px] text-orange-300">
                      Action Risk +{threat.action_risk}
                    </span>
                  )}

                  {threat.severity_risk > 0 && (
                    <span className="rounded-full bg-yellow-400/10 px-2.5 py-1 text-[11px] text-yellow-300">
                      Severity +{threat.severity_risk}
                    </span>
                  )}

                  {threat.anomaly_risk > 0 && (
                    <span className="rounded-full bg-red-400/10 px-2.5 py-1 text-[11px] text-red-300">
                      ML Anomaly +{threat.anomaly_risk}
                    </span>
                  )}

                  {threat.hdbscan_risk > 0 && (
                    <span className="rounded-full bg-purple-400/10 px-2.5 py-1 text-[11px] text-purple-300">
                      HDBSCAN Noise +{threat.hdbscan_risk}
                    </span>
                  )}

                </div>

              </div>

            </button>
          ))
        )}

      </div>

      {/* INVESTIGATION MODAL */}
      {selectedThreat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
          onClick={() => setSelectedThreat(null)}
        >

          <div
            className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0b111c] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mb-6 flex items-start justify-between">

              <div>
                <div className="text-xs font-semibold tracking-wider text-red-400">
                  THREAT INVESTIGATION
                </div>

                <h2 className="mt-1 text-2xl font-semibold text-white">
                  {selectedThreat.action}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Log #{selectedThreat.log_id}
                </p>
              </div>

              <button
                onClick={() => setSelectedThreat(null)}
                className="text-xl text-slate-500 transition hover:text-white"
              >
                ✕
              </button>

            </div>

            {/* CORE DETAILS */}
            <div className="grid grid-cols-2 gap-3">

              {[
                ["Device", selectedThreat.device_id],
                ["Severity", selectedThreat.severity],
                ["Risk Score", selectedThreat.risk_score],
                ["Risk Level", selectedThreat.risk_level],
                [
                  "Anomaly Score",
                  typeof selectedThreat.anomaly_score === "number"
                    ? selectedThreat.anomaly_score.toFixed(4)
                    : "—",
                ],
                [
                  "Cluster",
                  selectedThreat.is_noise
                    ? "HDBSCAN Noise"
                    : `Cluster ${selectedThreat.cluster}`,
                ],
                [
                  "Cluster Probability",
                  typeof selectedThreat.cluster_probability === "number"
                    ? selectedThreat.cluster_probability.toFixed(3)
                    : "—",
                ],
                [
                  "HDBSCAN Noise",
                  selectedThreat.is_noise ? "Yes" : "No",
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/5 bg-white/[0.025] p-4"
                >
                  <div className="text-xs text-slate-600">
                    {label}
                  </div>

                  <div
                    className={`mt-1 text-sm ${
                      label === "Risk Level"
                        ? getRiskColor(value)
                        : "text-slate-200"
                    }`}
                  >
                    {value}
                  </div>
                </div>
              ))}

            </div>

            {/* RISK BREAKDOWN */}
            <div className="mt-5">

              <div className="mb-3 text-xs font-semibold tracking-wider text-slate-500">
                RISK CONTRIBUTION
              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  ["Action Risk", selectedThreat.action_risk],
                  ["Severity Risk", selectedThreat.severity_risk],
                  ["Anomaly Risk", selectedThreat.anomaly_risk],
                  ["HDBSCAN Risk", selectedThreat.hdbscan_risk],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.025] px-4 py-3"
                  >
                    <span className="text-sm text-slate-500">
                      {label}
                    </span>

                    <span className="font-semibold text-white">
                      +{value || 0}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            <button
              onClick={() => setSelectedThreat(null)}
              className="mt-6 w-full rounded-xl border border-cyan-400/20 bg-cyan-400/5 py-3 text-cyan-300 transition hover:bg-cyan-400/10"
            >
              Close Investigation
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Threats;