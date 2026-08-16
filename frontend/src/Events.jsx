import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Database,
  RefreshCw,
  Search,
  ShieldAlert,
} from "lucide-react";

function SeverityBadge({ severity }) {
  const styles = {
    CRITICAL: "bg-red-500/10 text-red-400 border-red-400/20",
    HIGH: "bg-orange-500/10 text-orange-400 border-orange-400/20",
    MEDIUM: "bg-yellow-500/10 text-yellow-400 border-yellow-400/20",
    LOW: "bg-emerald-500/10 text-emerald-400 border-emerald-400/20",
  };

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        styles[severity] || styles.LOW
      }`}
    >
      {severity || "UNKNOWN"}
    </span>
  );
}

export default function Events({ onBack }) {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLogs = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/logs");

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      setLogs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
      setError("Unable to load security events.");
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filteredLogs = logs.filter((log) => {
    const value = search.toLowerCase();

    return (
      String(log.user_name || "")
        .toLowerCase()
        .includes(value) ||
      String(log.device_id || "")
        .toLowerCase()
        .includes(value) ||
      String(log.action || "")
        .toLowerCase()
        .includes(value) ||
      String(log.source_ip || "")
        .toLowerCase()
        .includes(value) ||
      String(log.destination_ip || "")
        .toLowerCase()
        .includes(value)
    );
  });

  const highSeverityCount = logs.filter(
    (log) =>
      log.severity === "HIGH" ||
      log.severity === "CRITICAL"
  ).length;

  return (
    <div className="mx-auto max-w-[1600px] p-5 lg:p-8">

      {/* HEADER */}
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">

        <div>
          <button
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-sm text-slate-500 transition hover:text-cyan-400"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>

          <div className="flex items-center gap-2 text-xs text-cyan-400">
            <Activity size={14} />
            SECURITY EVENT MONITOR
          </div>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Security Events
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Live security activity collected by the AEGIS detection pipeline.
          </p>
        </div>

        <button
          onClick={fetchLogs}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300 transition hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>

      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* STATS */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <div className="flex items-center gap-3">
            <Database className="text-cyan-400" size={20} />

            <div>
              <p className="text-xs text-slate-500">
                Total Events
              </p>

              <p className="text-2xl font-bold text-white">
                {logs.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-red-400" size={20} />

            <div>
              <p className="text-xs text-slate-500">
                High Severity
              </p>

              <p className="text-2xl font-bold text-white">
                {highSeverityCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-yellow-400" size={20} />

            <div>
              <p className="text-xs text-slate-500">
                Showing
              </p>

              <p className="text-2xl font-bold text-white">
                {filteredLogs.length}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* SEARCH */}
      <div className="mb-5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">

        <Search
          size={17}
          className="text-slate-600"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search user, device, action, or IP..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
        />

      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="border-b border-white/[0.07] bg-white/[0.025]">
              <tr>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  ID
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  User
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  Device
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  Source IP
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  Action
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-medium text-slate-500">
                  Severity
                </th>

              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.05]">

              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-cyan-400"
                  >
                    Loading security events...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No events found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="transition hover:bg-white/[0.025]"
                  >

                    <td className="px-5 py-4 text-sm text-slate-500">
                      #{log.id}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-white">
                      {log.user_name || "—"}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-400">
                      {log.device_id || "—"}
                    </td>

                    <td className="px-5 py-4 font-mono text-xs text-slate-500">
                      {log.source_ip || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-slate-200">
                        {log.action || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs text-emerald-400">
                        {log.status || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <SeverityBadge severity={log.severity} />
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}