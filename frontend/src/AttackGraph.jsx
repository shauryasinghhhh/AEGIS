import { useEffect, useMemo, useState } from "react";

function AttackGraph({ onBack }) {
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  const fetchGraph = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/detect"
      );

      if (!response.ok) {
        throw new Error("Failed to load attack graph");
      }

      const data = await response.json();

      setDetections(data.detections || []);
    } catch (err) {
      console.error("Attack graph error:", err);
      setError("Unable to load attack graph.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraph();
  }, []);

  const graphData = useMemo(() => {
    const devices = [
      ...new Set(detections.map((d) => d.device_id)),
    ];

    const actions = [
      ...new Set(detections.map((d) => d.action)),
    ];

    const noiseCount = detections.filter(
      (d) => d.is_noise
    ).length;

    return {
      devices,
      actions,
      noiseCount,
    };
  }, [detections]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-sm text-cyan-400">
          Building attack graph...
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
          onClick={fetchGraph}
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
            GRAPH INTELLIGENCE
          </div>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Attack Graph
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Behavioral relationships between devices, actions, and detected threats.
          </p>
        </div>

        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-5 py-3">
          <div className="text-xs text-slate-500">
            Threat Nodes
          </div>

          <div className="text-2xl font-semibold text-cyan-300">
            {detections.length}
          </div>
        </div>

      </div>

      {/* GRAPH */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 lg:p-8">

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>
            <h2 className="text-lg font-semibold text-white">
              Threat Relationship Map
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Devices → suspicious actions → detection events
            </p>
          </div>

          <div className="flex gap-5 text-xs">
            <span className="text-cyan-400">
              ● Device
            </span>

            <span className="text-orange-400">
              ● Action
            </span>

            <span className="text-red-400">
              ● Threat
            </span>
          </div>

        </div>

        {detections.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            No detected threats available for graph analysis.
          </div>
        ) : (
          <div className="space-y-10">

            {graphData.devices.map((device) => {

              const deviceThreats = detections.filter(
                (d) => d.device_id === device
              );

              return (
                <div key={device}>

                  <div className="flex flex-col gap-4 xl:flex-row xl:items-center">

                    {/* DEVICE NODE */}
                    <div className="min-w-[200px] rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-5 py-4">

                      <div className="text-xs font-semibold text-cyan-400">
                        DEVICE
                      </div>

                      <div className="mt-1 font-semibold text-white">
                        {device}
                      </div>

                      <div className="mt-1 text-xs text-slate-500">
                        {deviceThreats.length} detected events
                      </div>

                    </div>

                    {/* CONNECTION */}
                    <div className="hidden h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-orange-400/20 xl:block" />

                    {/* ACTION NODES */}
                    <div className="flex flex-1 flex-wrap gap-3">

                      {deviceThreats.map((threat) => (

                        <button
                          key={`${device}-${threat.log_id}`}
                          onClick={() => setSelected(threat)}
                          className="rounded-xl border border-orange-400/20 bg-orange-400/5 px-4 py-3 text-left transition hover:border-orange-400/50 hover:bg-orange-400/10"
                        >

                          <div className="text-xs font-semibold text-orange-400">
                            ACTION
                          </div>

                          <div className="mt-1 text-sm font-semibold text-white">
                            {threat.action}
                          </div>

                          <div className="mt-1 flex items-center gap-2 text-xs">
                            <span className="text-slate-500">
                              Risk
                            </span>

                            <span
                              className={
                                threat.risk_score >= 90
                                  ? "text-red-400"
                                  : threat.risk_score >= 70
                                  ? "text-orange-400"
                                  : "text-yellow-400"
                              }
                            >
                              {threat.risk_score}
                            </span>

                            {threat.is_noise && (
                              <span className="text-purple-400">
                                • Noise
                              </span>
                            )}

                          </div>

                        </button>

                      ))}

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

      {/* SUMMARY */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">

          <div className="text-sm text-slate-500">
            Devices
          </div>

          <div className="mt-2 text-3xl font-semibold text-cyan-300">
            {graphData.devices.length}
          </div>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">

          <div className="text-sm text-slate-500">
            Unique Actions
          </div>

          <div className="mt-2 text-3xl font-semibold text-orange-400">
            {graphData.actions.length}
          </div>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">

          <div className="text-sm text-slate-500">
            Anomalous Events
          </div>

          <div className="mt-2 text-3xl font-semibold text-red-400">
            {detections.filter((d) => d.is_anomaly).length}
          </div>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">

          <div className="text-sm text-slate-500">
            HDBSCAN Noise
          </div>

          <div className="mt-2 text-3xl font-semibold text-purple-400">
            {graphData.noiseCount}
          </div>

        </div>

      </div>

      {/* DETAILS MODAL */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">

          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#0b111c] p-6 shadow-2xl">

            <div className="mb-6 flex items-start justify-between">

              <div>

                <div className="text-xs font-semibold text-red-400">
                  DETECTION NODE
                </div>

                <h2 className="mt-1 text-2xl font-semibold text-white">
                  {selected.action}
                </h2>

              </div>

              <button
                onClick={() => setSelected(null)}
                className="text-xl text-slate-500 transition hover:text-white"
              >
                ✕
              </button>

            </div>

            <div className="grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Log ID
                </div>

                <div className="mt-1 text-sm text-white">
                  #{selected.log_id}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Device
                </div>

                <div className="mt-1 text-sm text-white">
                  {selected.device_id}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Risk Score
                </div>

                <div className="mt-1 text-sm font-semibold text-red-400">
                  {selected.risk_score}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Risk Level
                </div>

                <div className="mt-1 text-sm text-white">
                  {selected.risk_level}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Cluster
                </div>

                <div className="mt-1 text-sm text-white">
                  {selected.is_noise
                    ? "HDBSCAN Noise"
                    : `Cluster ${selected.cluster}`}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] p-4">
                <div className="text-xs text-slate-600">
                  Anomaly Score
                </div>

                <div className="mt-1 text-sm text-cyan-300">
                  {selected.anomaly_score?.toFixed(4)}
                </div>
              </div>

            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl border border-cyan-400/20 bg-cyan-400/5 py-3 text-cyan-300 transition hover:bg-cyan-400/10"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default AttackGraph;