import { useEffect, useMemo, useState } from "react";

function Analytics({ onBack }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/detect"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch analytics");
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error("Analytics error:", err);
      setError("Unable to load security analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const stats = useMemo(() => {
    if (!data) return null;

    const detections = data.detections || [];

    const actions = {};
    const devices = {};

    detections.forEach((item) => {
      actions[item.action] =
        (actions[item.action] || 0) + 1;

      devices[item.device_id] =
        (devices[item.device_id] || 0) + 1;
    });

    const averageRisk =
      detections.length > 0
        ? Math.round(
            detections.reduce(
              (sum, item) => sum + (item.risk_score || 0),
              0
            ) / detections.length
          )
        : 0;

    const noiseCount = detections.filter(
      (item) => item.is_noise
    ).length;

    return {
      actions: Object.entries(actions).sort(
        (a, b) => b[1] - a[1]
      ),

      devices: Object.entries(devices).sort(
        (a, b) => b[1] - a[1]
      ),

      averageRisk,
      noiseCount,
    };
  }, [data]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-sm text-cyan-400">
          Loading security analytics...
        </div>
      </div>
    );
  }

  if (error || !data || !stats) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <div className="text-sm text-red-400">
          {error || "Unable to load analytics."}
        </div>

        <button
          onClick={fetchAnalytics}
          className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06]"
        >
          Try Again
        </button>
      </div>
    );
  }

  const risk = data.risk_summary || {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  const riskItems = [
    ["Critical", risk.critical, "bg-red-400"],
    ["High", risk.high, "bg-orange-400"],
    ["Medium", risk.medium, "bg-yellow-400"],
    ["Low", risk.low, "bg-emerald-400"],
  ];

  const maxAction = Math.max(
    ...stats.actions.map(([, count]) => count),
    1
  );

  const maxDevice = Math.max(
    ...stats.devices.map(([, count]) => count),
    1
  );

  const anomalyRate =
    data.total_logs > 0
      ? Math.round(
          (data.anomalies_detected / data.total_logs) * 100
        )
      : 0;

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
            SECURITY ANALYTICS
          </div>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Security Analytics
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Behavioral intelligence and threat distribution across AEGIS.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          className="flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm text-cyan-300 transition hover:bg-cyan-400/10"
        >
          ↻ Refresh Analytics
        </button>

      </div>

      {/* SUMMARY */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="text-sm text-slate-500">
            Total Events
          </div>

          <div className="mt-2 text-3xl font-semibold text-white">
            {data.total_logs}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="text-sm text-slate-500">
            Anomalies
          </div>

          <div className="mt-2 text-3xl font-semibold text-red-400">
            {data.anomalies_detected}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="text-sm text-slate-500">
            Anomaly Rate
          </div>

          <div className="mt-2 text-3xl font-semibold text-orange-400">
            {anomalyRate}%
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="text-sm text-slate-500">
            Average Risk
          </div>

          <div className="mt-2 text-3xl font-semibold text-cyan-300">
            {stats.averageRisk}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
          <div className="text-sm text-slate-500">
            Devices Affected
          </div>

          <div className="mt-2 text-3xl font-semibold text-purple-300">
            {stats.devices.length}
          </div>
        </div>

      </div>

      {/* MAIN ANALYTICS */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* RISK */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">

          <h2 className="text-lg font-semibold text-white">
            Risk Distribution
          </h2>

          <p className="mt-1 mb-7 text-sm text-slate-500">
            Current security posture
          </p>

          <div className="space-y-6">

            {riskItems.map(([label, count, color]) => (
              <div key={label}>

                <div className="mb-2 flex justify-between">
                  <span className="text-sm text-slate-400">
                    {label}
                  </span>

                  <span className="text-sm font-semibold text-white">
                    {count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/5">

                  <div
                    className={`h-full rounded-full ${color}`}
                    style={{
                      width: `${
                        data.total_logs > 0
                          ? (count / data.total_logs) * 100
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* ACTIONS */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">

          <h2 className="text-lg font-semibold text-white">
            Threat Actions
          </h2>

          <p className="mt-1 mb-6 text-sm text-slate-500">
            Detected actions requiring attention
          </p>

          {stats.actions.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-600">
              No detected actions.
            </div>
          ) : (
            <div className="space-y-4">

              {stats.actions.map(([action, count]) => (
                <div key={action}>

                  <div className="mb-2 flex justify-between">
                    <span className="text-sm text-slate-400">
                      {action}
                    </span>

                    <span className="text-sm text-white">
                      {count}
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5">

                    <div
                      className="h-full rounded-full bg-cyan-400"
                      style={{
                        width: `${(count / maxAction) * 100}%`,
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* DEVICES */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">

          <h2 className="text-lg font-semibold text-white">
            Suspicious Devices
          </h2>

          <p className="mt-1 mb-6 text-sm text-slate-500">
            Devices associated with detected threats
          </p>

          {stats.devices.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-600">
              No suspicious devices.
            </div>
          ) : (
            <div className="space-y-4">

              {stats.devices.map(([device, count]) => (
                <div key={device}>

                  <div className="mb-2 flex justify-between">
                    <span className="text-sm text-slate-400">
                      {device}
                    </span>

                    <span className="text-sm text-white">
                      {count} events
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5">

                    <div
                      className="h-full rounded-full bg-purple-400"
                      style={{
                        width: `${(count / maxDevice) * 100}%`,
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* ML INTELLIGENCE */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">

          <h2 className="text-lg font-semibold text-white">
            Detection Intelligence
          </h2>

          <p className="mt-1 mb-6 text-sm text-slate-500">
            AEGIS ML pipeline overview
          </p>

          <div className="grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-white/[0.025] border border-white/5 p-4">
                <div className="text-xs text-slate-600">
                  Isolation Forest
                </div>

                <div className="text-lg font-semibold text-cyan-300 mt-1">
                  {data.ml?.model || "Unavailable"}
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.025] border border-white/5 p-4">
                <div className="text-xs text-slate-600">
                  HDBSCAN
                </div>

                <div className="text-lg font-semibold text-cyan-300 mt-1">
                  {data.ml?.clustering || "Unavailable"}
                </div>
              </div>

  <div className="rounded-xl bg-white/[0.025] border border-white/5 p-4">
    <div className="text-xs text-slate-600">
      Features
    </div>

    <div className="text-lg font-semibold text-white mt-1">
      10
    </div>
  </div>

  <div className="rounded-xl bg-white/[0.025] border border-white/5 p-4">
    <div className="text-xs text-slate-600">
      Threshold
    </div>

    <div className="text-lg font-semibold text-cyan-300 mt-1">
      {data.ml?.threshold ?? "N/A"}
    </div>
  </div>


            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.025] p-4">
              <div className="text-xs text-slate-600">
                HDBSCAN Noise
              </div>

              <div className="mt-1 text-lg font-semibold text-orange-400">
                {stats.noiseCount}
              </div>
            </div>

          </div>

        </div>

      </div>

 
  );
}

export default Analytics;