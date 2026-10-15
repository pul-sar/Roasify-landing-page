import {
  Sparkles,
  FileCheck2,
  ArrowUpRight,
  TrendingUp,
  Lightbulb,
  CircleDollarSign,
  Gauge,
} from "lucide-react";

export function InstantInsights() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-32 pt-12 lg:px-8">
      {/* Eyebrow */}
      <div className="mb-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300/80">
          From raw CSV to executive summary
        </span>
      </div>

      {/* Glow behind card */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-3xl rounded-full bg-blue-600/20"
        style={{ filter: "blur(100px)" }}
      />

      {/* Main Insights Card */}
      <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-900/60 shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
        {/* Top hairline glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

        {/* Inner subtle grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #60a5fa 1px, transparent 1px), linear-gradient(to bottom, #60a5fa 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Header */}
        <div className="relative flex flex-col gap-4 border-b border-blue-500/10 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-medium text-white">Instant Insights</h2>
              <p className="text-sm text-blue-200/60">AI-parsed performance summary</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs font-medium text-blue-200">
            <FileCheck2 className="h-3.5 w-3.5 text-blue-400" />
            campaign_data_Q4.csv
          </div>
        </div>

        {/* Body */}
        <div className="relative grid grid-cols-1 gap-8 p-8 md:grid-cols-2">
          {/* Left: Metrics */}
          <div className="flex flex-col justify-between gap-8">
            {/* Net Profit */}
            <div>
              <div className="flex items-center gap-2 text-blue-200/70">
                <CircleDollarSign className="h-4 w-4" />
                <span className="text-sm font-medium uppercase tracking-wider">Net Profit</span>
              </div>
              <div className="mt-2 flex items-end gap-3">
                <span className="font-serif text-5xl font-bold text-white">$48,915</span>
                <span className="mb-1.5 flex items-center gap-1 rounded-md bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">
                  <ArrowUpRight className="h-3 w-3" /> +18.2%
                </span>
              </div>
              <p className="mt-1 text-sm text-blue-200/50">vs. previous 7 days</p>
            </div>

            {/* True ROAS */}
            <div className="rounded-2xl border border-blue-500/15 bg-blue-500/5 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-200/70">
                  <Gauge className="h-4 w-4" />
                  <span className="text-sm font-medium uppercase tracking-wider">True ROAS</span>
                </div>
                <span className="text-xs text-blue-200/50">Target: 3.00x</span>
              </div>
              <div className="mt-3 flex items-end gap-4">
                <span className="font-serif text-5xl font-bold text-blue-300">4.26x</span>
                <div className="mb-2 flex items-center gap-1 text-sm text-blue-200/80">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  Healthy
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-950/50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-300"
                  style={{ width: "85%", boxShadow: "0 0 10px rgba(59,130,246,0.6)" }}
                />
              </div>
            </div>
          </div>

          {/* Right: Recommendations */}
          <div className="rounded-2xl border border-blue-500/15 bg-slate-950/40 p-6">
            <div className="flex items-center gap-2 text-blue-200/70">
              <Lightbulb className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium uppercase tracking-wider">Scaling Recommendations</span>
            </div>
            <ul className="mt-5 space-y-5">
              {[
                {
                  title: "Scale 'Lookalike · Warm Audience'",
                  desc: "Increase budget by 20%. Sustained 5.35x ROAS over 7 days.",
                  tag: "High Priority",
                  tagColor: "text-blue-300 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Pause 'Cart Abandonment v3'",
                  desc: "ROAS dropped to 1.6x. Reallocate $3,200 budget to top performers.",
                  tag: "Action Needed",
                  tagColor: "text-amber-300 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Refresh Creatives for 'Q4 Holiday'",
                  desc: "Ad fatigue detected (Frequency 3.8). Test new video hooks.",
                  tag: "Optimization",
                  tagColor: "text-blue-200 bg-blue-500/5 border-blue-500/10",
                },
              ].map((rec) => (
                <li key={rec.title} className="flex gap-4">
                  <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10">
                    <div
                      className="h-1.5 w-1.5 rounded-full bg-blue-400"
                      style={{ boxShadow: "0 0 6px rgba(96,165,250,0.8)" }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-white">{rec.title}</h4>
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${rec.tagColor}`}
                      >
                        {rec.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-blue-200/60">{rec.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
