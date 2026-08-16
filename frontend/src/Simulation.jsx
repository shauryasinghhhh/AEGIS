import { useState } from "react";

function Simulation({ onBack }) {
  const [count, setCount] = useState(100);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const generateEvents = async () => {
    setGenerating(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/simulation/generate?count=${count}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      setResult(data);
    } catch (err) {
      console.error("Simulation error:", err);

      setError(
        "Unable to generate events. Check that the AEGIS backend is running."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] p-5 lg:p-8">

      {/* HEADER */}
      <div className="mb-8">

        <button
          onClick={onBack}
          className="mb-4 text-sm text-slate-500 transition hover:text-cyan-400"
        >
          ← Back to Dashboard
        </button>

        <div className="text-xs font-semibold tracking-wider text-cyan-400">
          SECURITY SIMULATION
        </div>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Event Simulation
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Generate synthetic security events and test the AEGIS detection pipeline.
        </p>

      </div>

      {/* MAIN */}
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

        {/* GENERATOR */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7">

          <div className="flex items-start justify-between gap-4">

            <div>
              <h2 className="text-xl font-semibold text-white">
                Generate Security Events
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Create realistic security log activity for AEGIS to analyze.
              </p>
            </div>

            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs text-cyan-300">
              ML READY
            </div>

          </div>

          <div className="mt-8">

            <label className="text-sm text-slate-400">
              Number of events
            </label>

            {/* PRESETS */}
            <div className="mt-3 flex flex-wrap gap-3">

              {[50, 100, 250, 500].map((value) => (
                <button
                  key={value}
                  onClick={() => setCount(value)}
                  disabled={generating}
                  className={`rounded-xl border px-5 py-3 transition ${
                    count === value
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                  } disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  {value}
                </button>
              ))}

            </div>

            {/* CUSTOM COUNT */}
            <div className="mt-6">

              <input
                type="number"
                min="1"
                max="1000"
                value={count}
                disabled={generating}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  if (value >= 1 && value <= 1000) {
                    setCount(value);
                  }
                }}
                className="w-full rounded-xl border border-white/10 bg-[#0b111c] px-4 py-3 text-white outline-none transition focus:border-cyan-400/40 disabled:opacity-50"
              />

              <p className="mt-2 text-xs text-slate-600">
                Maximum 1,000 events per simulation.
              </p>

            </div>

            {/* GENERATE */}
            <button
              onClick={generateEvents}
              disabled={generating || count < 1 || count > 1000}
              className="mt-6 flex w-full items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 py-4 font-semibold text-cyan-300 transition hover:bg-cyan-400/15 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {generating ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
                  Generating Events...
                </>
              ) : (
                "Generate Security Events"
              )}
            </button>

          </div>

          {/* ERROR */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* RESULT */}
          {result && (
            <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">

              <div className="text-xs font-semibold tracking-wider text-emerald-400">
                SIMULATION COMPLETE
              </div>

              <div className="mt-2 text-xl font-semibold text-white">
                Events generated successfully
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl bg-black/10 p-4">
                  <div className="text-xs text-slate-500">
                    Requested
                  </div>

                  <div className="mt-1 text-xl font-semibold text-white">
                    {count}
                  </div>
                </div>

                <div className="rounded-xl bg-black/10 p-4">
                  <div className="text-xs text-slate-500">
                    Status
                  </div>

                  <div className="mt-1 text-xl font-semibold text-emerald-400">
                    Success
                  </div>
                </div>

                <div className="rounded-xl bg-black/10 p-4">
                  <div className="text-xs text-slate-500">
                    Detection
                  </div>

                  <div className="mt-1 text-xl font-semibold text-cyan-300">
                    Ready
                  </div>
                </div>

              </div>

              {/* BACKEND RESPONSE */}
              {typeof result === "object" && (
                <div className="mt-4 rounded-xl border border-white/5 bg-black/10 p-4">

                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Backend Response
                  </div>

                  <pre className="max-h-40 overflow-auto text-xs text-slate-400">
                    {JSON.stringify(result, null, 2)}
                  </pre>

                </div>
              )}

            </div>
          )}

        </div>

        {/* PIPELINE */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7">

          <h2 className="text-xl font-semibold text-white">
            Detection Pipeline
          </h2>

          <p className="mb-7 mt-2 text-sm text-slate-500">
            AEGIS processing flow
          </p>

          <div className="space-y-3">

            {[
              ["01", "Event Generation", "Active"],
              ["02", "PostgreSQL Storage", "Active"],
              ["03", "Feature Engineering", "Active"],
              ["04", "Isolation Forest", "Active"],
              ["05", "HDBSCAN", "Active"],
              ["06", "Risk Engine", "Active"],
              ["07", "Threat Dashboard", "Active"],
            ].map(([number, name, status]) => (
              <div
                key={number}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
              >

                <div className="font-mono text-xs text-cyan-400">
                  {number}
                </div>

                <div className="flex-1">

                  <div className="text-sm text-white">
                    {name}
                  </div>

                  <div className="mt-1 text-xs text-emerald-400">
                    ● {status}
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Simulation;