
import Simulation from "./Simulation";
import AttackGraph from "./AttackGraph";
import Analytics from "./Analytics";
import Threats from "./Threats";
import Events from "./Events";
import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  ChevronRight,
  CircleDot,
  Database,
  LayoutDashboard,
  Menu,
  Network,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";




function StatCard({ icon: Icon, label, value, detail, danger }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.055]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{label}</p>

          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            {value}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {detail}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3 ${
            danger
              ? "border-red-400/20 bg-red-400/10 text-red-400"
              : "border-cyan-400/20 bg-cyan-400/10 text-cyan-400"
          }`}
        >
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function RiskBadge({ level }) {
const styles = {
    CRITICAL: "bg-red-500/10 text-red-400 border-red-400/20",
    HIGH: "bg-orange-500/10 text-orange-400 border-orange-400/20",
    MEDIUM: "bg-yellow-500/10 text-yellow-400 border-yellow-400/20",
    LOW: "bg-emerald-500/10 text-emerald-400 border-emerald-400/20",
  };

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${styles[level]}`}
    >
      {level}
    </span>
  );
}

function App() {
const [data, setData] = useState(null);
const [selectedThreat, setSelectedThreat] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [page, setPage] = useState("dashboard");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/detect")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch detection data");
        }

        return response.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to connect to AEGIS backend");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070b12] text-cyan-400">
        Loading AEGIS detection engine...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070b12] text-red-400">
        {error}
      </div>
    );
  }
  if (page === "events") {
    return <Events onBack={() => setPage("dashboard")} />;
  }
  if (page === "threats") {
    return <Threats onBack={() => setPage("dashboard")} />;
  }
  if (page === "analytics") {
    return <Analytics onBack={() => setPage("dashboard")} />;
  }
  if (page === "attack-graph") {
    return <AttackGraph onBack={() => setPage("dashboard")} />;
  }
  if (page === "simulation") {
    return <Simulation onBack={() => setPage("dashboard")} />;
  }

const threats = data.detections;
const activityBuckets = Array(12).fill(0);

threats.forEach((threat) => {
const index = Math.min(
    11,
    Math.floor((threat.log_id / Math.max(data.total_logs, 1)) * 12)
  );

  activityBuckets[index]++;
});

const maxActivity = Math.max(...activityBuckets, 1);

const detectionHealth = Math.max(
  0,
  Math.round(100 - (data.anomalies_detected / data.total_logs) * 100)
);

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-200">

      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-[-200px] h-[500px] w-[500px] rounded-full bg-cyan-500/[0.06] blur-[120px]" />

        <div className="absolute right-[-100px] top-1/3 h-[500px] w-[500px] rounded-full bg-violet-500/[0.05] blur-[140px]" />
      </div>

      <div className="relative flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 border-r border-white/[0.07] bg-[#090e17]/90 px-4 py-5 lg:block">

          {/* Logo */}
          <div className="flex items-center gap-3 px-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
              <Shield size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide text-white">
                AEGIS
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Cyber Defense
              </p>
            </div>

          </div>

          {/* Operations */}
          <div className="mt-10">

            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
              Operations
            </p>

            <nav className="mt-3 space-y-1">

              {[
                [LayoutDashboard, "Dashboard", true],
                [ShieldAlert, "Threats", false, "threats"],
                [Activity, "Events", false, "events"],
                [BarChart3, "Analytics", false, "analytics"],
                [Network, "Attack Graph", false, "attack-graph"],
                [Terminal, "Simulation", false, "simulation"],
              ].map(([Icon, label, active, pageName]) => (

                <button
                    key={label}
                    onClick={() => pageName && setPage(pageName)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      active
                        ? "border border-cyan-400/10 bg-cyan-400/[0.08] text-cyan-300"
                        : "text-slate-500 hover:bg-white/[0.04] hover:text-slate-200"
                    }`}
                  >
                  <Icon size={18} />
                  {label}
                </button>

              ))}

            </nav>

          </div>

          {/* System */}
          <div className="mt-10">

            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
              System
            </p>

            <button className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-200">
              <Settings size={18} />
              Settings
            </button>

          </div>

          {/* System status */}
          <div className="mt-32">

            <div className="rounded-xl border border-emerald-400/10 bg-emerald-400/[0.04] p-4">

              <div className="flex items-center gap-2">

                <CircleDot
                  size={12}
                  className="fill-emerald-400 text-emerald-400"
                />

                <span className="text-xs font-medium text-emerald-400">
                  System Online
                </span>

              </div>

              <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                Detection pipeline operational
              </p>

            </div>

          </div>

        </aside>

        {/* MAIN */}
        <main className="min-w-0 flex-1">

          {/* TOP BAR */}
          <header className="flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#090e17]/70 px-5 backdrop-blur-xl lg:px-8">

            <div className="flex items-center gap-3">

              <button className="rounded-lg p-2 text-slate-400 hover:bg-white/[0.05] lg:hidden">
                <Menu size={21} />
              </button>

              <div>
                <p className="text-xs text-slate-500">
                  Security Operations
                </p>

                <h2 className="text-lg font-semibold text-white">
                  Command Center
                </h2>
              </div>

            </div>

            <div className="flex items-center gap-3">

              {/* Search */}
              <div className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 md:flex">

                <Search
                  size={15}
                  className="text-slate-600"
                />

                <input
                  placeholder="Search..."
                  className="w-32 bg-transparent text-sm outline-none placeholder:text-slate-600"
                />

              </div>

              {/* Notifications */}
              <button className="relative rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 text-slate-400 hover:text-white">

                <Bell size={18} />

                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-400" />

              </button>

              {/* Profile */}
              <div className="hidden h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-bold text-white sm:flex">
                A
              </div>

            </div>

          </header>

          {/* CONTENT */}
          <div className="mx-auto max-w-[1600px] p-5 lg:p-8">

            {/* Heading */}
            <section className="mb-7">

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

<div>

  <div className="mb-3 flex items-center gap-2 text-xs text-cyan-400">
    <Zap size={14} />

    <span>
      AI DEFENSE ENGINE ACTIVE
    </span>
  </div>

  <div className="flex items-start justify-between gap-6">

    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
        Security Overview
      </h1>

      <p className="mt-2 max-w-2xl text-sm text-slate-500">
        Real-time visibility into AEGIS behavioral detection,
        anomalies, and emerging security threats.
      </p>
    </div>

    <button
      onClick={() => window.location.reload()}
      className="shrink-0 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400/10"
    >
      ↻ Refresh Data
    </button>

  </div>

</div>

<div className="flex items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/[0.04] px-3 py-2 text-xs text-emerald-400">

  <CircleDot
    size={11}
    className="fill-emerald-400"
  />

  All systems operational

</div>

</div>

</section>
            {/* STAT CARDS */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              <StatCard
                icon={Database}
                label="Total Events"
                value={data.total_logs}
                detail="Security events analyzed"
              />

              <StatCard
                icon={Activity}
                label="Anomalies"
                value={data.anomalies_detected}
                detail="Detected by ML pipeline"
              />

              <StatCard
                icon={ShieldAlert}
                label="Critical Threats"
                value={data.risk_summary.critical}
                detail="Require immediate attention"
                danger
              />

              <StatCard
                icon={Shield}
                label="Normal Event Rate"
                value={`${detectionHealth}%`}
                detail="Events without detected anomalies"
              />

            </section>

            {/* CHART + RISK */}
            <section className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">

              {/* Threat activity */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="font-semibold text-white">
                      Threat Activity
                    </h3>

                    <p className="mt-1 text-xs text-slate-600">
                      Behavioral events over time
                    </p>

                  </div>

                  <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-cyan-400">
                    View analytics
                    <ChevronRight size={14} />
                  </button>

                </div>

                <div className="mt-7 h-56">

                <div className="flex h-full items-end gap-2">
  {activityBuckets.map((count, index) => (
    <div
      key={index}
      className="group relative flex h-full flex-1 items-end"
    >
      <div
        className="w-full rounded-t-sm bg-gradient-to-t from-cyan-500/10 to-cyan-400/50 transition group-hover:from-cyan-500/30 group-hover:to-cyan-300"
        style={{
          height: `${Math.max((count / maxActivity) * 100, 4)}%`,
        }}
      />
    </div>
  ))}
</div>

                </div>

                <div className="mt-3 flex justify-between text-[10px] text-slate-700">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>Now</span>
                </div>

              </div>

              {/* Risk */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">

                <h3 className="font-semibold text-white">
                  Risk Distribution
                </h3>

                <p className="mt-1 text-xs text-slate-600">
                  Current security posture
                </p>

                <div className="mt-7 space-y-5">

                  {[
                    ["Critical", data.risk_summary.critical, "bg-red-400"],
                    ["High", data.risk_summary.high, "bg-orange-400"],
                    ["Medium", data.risk_summary.medium, "bg-yellow-400"],
                    ["Low", data.risk_summary.low, "bg-emerald-400"],
                  ].map(([label, value, color]) => (

                    <div key={label}>

                      <div className="mb-2 flex justify-between text-xs">

                        <span className="text-slate-400">
                          {label}
                        </span>

                        <span className="font-medium text-white">
                          {value}
                        </span>

                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.05]">

                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{
                            width: `${Math.max(value, 3)}%`,
                          }}
                        />

                      </div>

                    </div>

                  ))}

                </div>

                <div className="mt-7 border-t border-white/[0.07] pt-5">

                  <div className="flex items-center gap-2 text-xs text-slate-500">

                    <AlertTriangle
                      size={14}
                      className="text-yellow-400"
                    />

                    {data.anomalies_detected} events require investigation


                  </div>

                </div>

              </div>

            </section>

            {/* ACTIVE THREATS */}
            <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-xl">

              <div className="flex items-center justify-between border-b border-white/[0.07] p-5">

                <div>

                  <h3 className="font-semibold text-white">
                    Active Threats
                  </h3>

                  <p className="mt-1 text-xs text-slate-600">
                    Highest-risk detections from the AI engine
                  </p>

                </div>

                <button className="text-xs text-cyan-400 hover:text-cyan-300">
                  View all
                </button>

              </div>

              <div className="divide-y divide-white/[0.05]">

              {threats.map((threat) => (
  <div
    key={threat.log_id}
    onClick={() => setSelectedThreat(threat)}
    className="flex cursor-pointer flex-col gap-4 p-5 transition hover:bg-white/[0.04] md:flex-row md:items-center md:justify-between"
  >
    <div className="flex items-center gap-4">

      <div className="rounded-xl border border-red-400/10 bg-red-400/[0.06] p-3 text-red-400">
        <ShieldAlert size={18} />
      </div>

      <div>
        <p className="text-sm font-medium text-white">
          {threat.action}
        </p>

        <p className="mt-1 text-xs text-slate-600">
          Device: {threat.device_id}
        </p>
      </div>

    </div>

    <div className="flex items-center gap-5">

      <div className="text-right">
        <p className="text-[10px] uppercase tracking-wider text-slate-600">
          Risk
        </p>

        <p className="mt-1 text-lg font-semibold text-white">
          {threat.risk_score}
          <span className="text-xs text-slate-600">
            /100
          </span>
        </p>
      </div>

      <RiskBadge level={threat.risk_level} />

      <ChevronRight
        size={17}
        className="hidden text-slate-700 md:block"
      />

    </div>
  </div>
))}
              </div>

            </section>

          </div>

          {selectedThreat && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

    <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0b111b] p-6 shadow-2xl">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
            Threat Investigation
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            {selectedThreat.action}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {selectedThreat.device_id}
          </p>
        </div>

        <button
          onClick={() => setSelectedThreat(null)}
          className="rounded-lg px-3 py-2 text-slate-500 hover:bg-white/5 hover:text-white"
        >
          ✕
        </button>

      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-xl border border-red-400/10 bg-red-400/5 p-4">
          <p className="text-xs text-slate-500">
            Risk Score
          </p>

          <p className="mt-1 text-3xl font-bold text-red-400">
            {selectedThreat.risk_score}
            <span className="text-sm text-slate-600">
              /100
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-500">
            Risk Level
          </p>

          <div className="mt-3">
            <RiskBadge level={selectedThreat.risk_level} />
          </div>
        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-semibold text-white">
          Detection Analysis
        </h3>

        <div className="mt-3 space-y-2">

          <div className="flex justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-slate-400">
              Isolation Forest
            </span>

            <span className="text-sm text-red-400">
              {selectedThreat.is_anomaly
                ? "Anomaly detected"
                : "Normal"}
            </span>
          </div>

          <div className="flex justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-slate-400">
              HDBSCAN
            </span>

            <span className="text-sm text-red-400">
              {selectedThreat.is_noise
                ? "Noise / Outlier"
                : `Cluster ${selectedThreat.cluster}`}
            </span>
          </div>

          <div className="flex justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-slate-400">
              Severity
            </span>

            <span className="text-sm text-white">
              {selectedThreat.severity}
            </span>
          </div>

          <div className="flex justify-between rounded-lg bg-white/[0.03] p-3">
            <span className="text-sm text-slate-400">
              Anomaly Score
            </span>

            <span className="text-sm text-white">
              {selectedThreat.anomaly_score.toFixed(4)}
            </span>
          </div>

        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-semibold text-white">
          Risk Breakdown
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-3">

          {[
            ["Action Risk", selectedThreat.action_risk],
            ["Severity Risk", selectedThreat.severity_risk],
            ["Anomaly Risk", selectedThreat.anomaly_risk],
            ["Anomaly Bonus", selectedThreat.anomaly_bonus],
            ["HDBSCAN Risk", selectedThreat.hdbscan_risk],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
            >
              <p className="text-xs text-slate-500">
                {label}
              </p>

              <p className="mt-1 text-lg font-semibold text-white">
                {value}
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>

  </div>
)}

        </main>

      </div>

    </div>
  );
}

export default App;
