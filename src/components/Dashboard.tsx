import {
  TrendingUp,
  Search,
  Calendar,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Wallet,
  Activity,
  LayoutDashboard,
  Megaphone,
  FileBarChart,
  Users,
  Settings,
  LifeBuoy,
} from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const roasTrend = [
  { d: "Mon", roas: 3.2 },
  { d: "Tue", roas: 3.6 },
  { d: "Wed", roas: 3.4 },
  { d: "Thu", roas: 4.1 },
  { d: "Fri", roas: 4.5 },
  { d: "Sat", roas: 4.8 },
  { d: "Sun", roas: 4.26 },
];

type Campaign = {
  name: string;
  status: "active" | "paused" | "warning";
  spend: number;
  revenue: number;
  roas: number;
  trend: number[];
};

const campaigns: Campaign[] = [
  { name: "Q4 Holiday Retargeting", status: "active", spend: 4280, revenue: 21300, roas: 4.98, trend: [3.6, 3.9, 4.1, 4.3, 4.6, 4.8, 4.98] },
  { name: "Lookalike · Warm Audience", status: "active", spend: 5400, revenue: 28900, roas: 5.35, trend: [4.2, 4.5, 4.4, 4.8, 5.0, 5.2, 5.35] },
  { name: "Black Friday Blast", status: "active", spend: 8650, revenue: 38925, roas: 4.5, trend: [3.8, 4.0, 4.2, 4.1, 4.3, 4.4, 4.5] },
  { name: "Spring Collection Launch", status: "paused", spend: 2100, revenue: 6300, roas: 3.0, trend: [2.8, 3.0, 3.1, 3.0, 3.0, 3.0, 3.0] },
  { name: "Cart Abandonment v3", status: "warning", spend: 3200, revenue: 5120, roas: 1.6, trend: [2.4, 2.2, 2.0, 1.9, 1.8, 1.7, 1.6] },
];

const kpis = [
  { icon: Wallet, label: "Total Spend", value: "$23,630", delta: "+12.4%", up: true },
  { icon: DollarSign, label: "Total Revenue", value: "$100,545", delta: "+18.2%", up: true },
  { icon: TrendingUp, label: "Avg ROAS", value: "4.26×", delta: "+0.34", up: true },
  { icon: Activity, label: "Active Campaigns", value: "4 / 5", delta: "1 paused", up: false },
];

function Sparkline({ points, stroke }: { points: number[]; stroke: string }) {
  const w = 88;
  const h = 28;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const step = w / (points.length - 1);
  const coords = points.map(
    (p, i) => `${(i * step).toFixed(1)},${(h - ((p - min) / range) * (h - 4) - 2).toFixed(1)}`
  );
  return (
    <svg width={w} height={h} className="overflow-visible">
      <path
        d={"M" + coords.join(" L")}
        fill="none"
        stroke={stroke}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RoasBadge({ value }: { value: number }) {
  const tier = value >= 4 ? "great" : value >= 2.5 ? "ok" : "poor";
  const cls = {
    great: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    ok: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    poor: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  }[tier];
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${cls}`}>
      {value.toFixed(2)}×
    </span>
  );
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-blue-500/30 bg-slate-900/95 px-3 py-2 shadow-xl shadow-blue-500/10">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="text-sm font-semibold text-blue-300">ROAS {payload[0].value}×</div>
    </div>
  );
}

export function Dashboard() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-28 pt-6 lg:px-8">
      {/* Eyebrow */}
      <div className="mb-5 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-300/80">
          Your command center — live preview
        </span>
      </div>

      {/* Glow behind mockup */}
      <div
        className="pointer-events-none absolute inset-x-0 top-16 mx-auto h-80 max-w-5xl rounded-full bg-blue-600/20"
        style={{ filter: "blur(120px)" }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-slate-900/80 shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-blue-500/10 bg-slate-950/60 px-4 py-3">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-blue-400/80" />
          </div>
          <div className="mx-auto flex items-center gap-2 rounded-md border border-blue-500/15 bg-slate-900/80 px-3 py-1 text-xs text-slate-400">
            <span className="h-3 w-3 rounded-full border border-blue-400/50" />
            app.roasify.com/dashboard
          </div>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-56 shrink-0 border-r border-blue-500/10 bg-slate-950/40 p-4 lg:block">
            <div className="mb-6 flex items-center gap-2 px-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
                <TrendingUp className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-white">Roasify</span>
            </div>
            <nav className="flex flex-col gap-1">
              {[
                { icon: LayoutDashboard, label: "Dashboard", active: true },
                { icon: Megaphone, label: "Campaigns" },
                { icon: FileBarChart, label: "Reports" },
                { icon: Users, label: "Audiences" },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-blue-500/15 text-blue-200"
                      : "text-slate-400 hover:bg-blue-500/10 hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 border-t border-blue-500/10 pt-4">
              <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white">
                <Settings className="h-4 w-4" /> Settings
              </a>
              <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white">
                <LifeBuoy className="h-4 w-4" /> Support
              </a>
            </div>
          </aside>

          {/* Main */}
          <div className="min-w-0 flex-1 p-5 lg:p-6">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Campaign Performance</h2>
                <p className="mt-0.5 text-sm text-slate-400">Last 7 days · Facebook Ads</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-2 rounded-lg border border-blue-500/15 bg-slate-950/50 px-3 py-2 text-sm text-slate-400 sm:flex">
                  <Search className="h-4 w-4" />
                  <input
                    placeholder="Search campaigns"
                    className="w-36 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 rounded-lg border border-blue-500/15 bg-slate-950/50 px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-blue-500/10 hover:text-white">
                  <Calendar className="h-4 w-4" /> 7d
                </button>
                <button
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-2 text-sm font-semibold text-white transition-colors hover:from-blue-400 hover:to-blue-500"
                  style={{ boxShadow: "0 0 16px rgba(59,130,246,0.4)" }}
                >
                  <Download className="h-4 w-4" /> Export
                </button>
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {kpis.map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl border border-blue-500/15 bg-blue-500/5 p-4 transition-colors hover:border-blue-500/30"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                      <k.icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`flex items-center gap-0.5 text-xs font-semibold ${
                        k.up ? "text-blue-300" : "text-amber-300"
                      }`}
                    >
                      {k.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {k.delta}
                    </span>
                  </div>
                  <div className="mt-3 text-2xl font-bold text-white">{k.value}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{k.label}</div>
                </div>
              ))}
            </div>

            {/* Chart + Top performer */}
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-blue-500/15 bg-blue-500/5 p-4 lg:col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white">ROAS Trend</h3>
                    <p className="text-xs text-slate-400">Daily average</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-300">
                    <TrendingUp className="h-3 w-3" /> +33%
                  </span>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={roasTrend} margin={{ top: 10, right: 6, left: 6, bottom: 0 }}>
                      <defs>
                        <linearGradient id="roasFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="d"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#3b82f6", strokeOpacity: 0.3 }} />
                      <Area type="monotone" dataKey="roas" stroke="#60a5fa" strokeWidth={2.5} fill="url(#roasFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-blue-500/15 bg-blue-500/5 p-4">
                <h3 className="text-sm font-semibold text-white">Top Performer</h3>
                <p className="text-xs text-slate-400">Highest ROAS this week</p>
                <div className="mt-4 rounded-lg border border-blue-500/20 bg-slate-950/40 p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                      <Megaphone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-white">Lookalike · Warm</div>
                      <div className="text-xs text-slate-400">$5,400 spend</div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <div className="text-3xl font-bold text-blue-300">5.35×</div>
                      <div className="text-xs text-slate-400">ROAS</div>
                    </div>
                    <RoasBadge value={5.35} />
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { label: "Profit", value: "$23,500" },
                    { label: "CPA", value: "$1.92" },
                    { label: "CTR", value: "2.8%" },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{r.label}</span>
                      <span className="font-semibold text-white">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Data table */}
            <div className="mt-3 overflow-hidden rounded-xl border border-blue-500/15 bg-blue-500/5">
              <div className="flex items-center justify-between border-b border-blue-500/10 px-4 py-3">
                <h3 className="text-sm font-semibold text-white">Campaigns</h3>
                <button className="flex items-center gap-1.5 rounded-lg border border-blue-500/15 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-blue-500/10 hover:text-white">
                  <Filter className="h-3.5 w-3.5" /> Filter
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left" style={{ minWidth: "40rem" }}>
                  <thead>
                    <tr className="border-b border-blue-500/10 text-xs uppercase tracking-wider text-slate-400">
                      <th className="px-4 py-3 font-medium">Campaign</th>
                      <th className="px-4 py-3 text-right font-medium">Spend</th>
                      <th className="px-4 py-3 text-right font-medium">Revenue</th>
                      <th className="px-4 py-3 text-right font-medium">ROAS</th>
                      <th className="px-4 py-3 text-right font-medium">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((c) => {
                      const dot =
                        c.status === "active" ? "bg-blue-400" : c.status === "warning" ? "bg-amber-400" : "bg-blue-500/40";
                      const sparkColor = c.roas >= 4 ? "#60a5fa" : c.roas >= 2.5 ? "#fbbf24" : "#fb7185";
                      return (
                        <tr
                          key={c.name}
                          className="border-b border-blue-500/5 transition-colors last:border-0 hover:bg-blue-500/5"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <span className="relative flex h-2.5 w-2.5">
                                {c.status === "active" && (
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400/50" />
                                )}
                                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-white">{c.name}</div>
                                <div className="text-xs capitalize text-slate-400">{c.status}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-slate-300">
                            ${c.spend.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-white">
                            ${c.revenue.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <RoasBadge value={c.roas} />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end">
                              <Sparkline points={c.trend} stroke={sparkColor} />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-blue-500/10 px-4 py-3 text-xs text-slate-400">
                <span>Showing 5 of 5 campaigns</span>
                <div className="flex items-center gap-2">
                  <button className="rounded-md border border-blue-500/15 px-2 py-1 transition-colors hover:bg-blue-500/10 hover:text-white">
                    Prev
                  </button>
                  <button className="rounded-md border border-blue-500/15 px-2 py-1 transition-colors hover:bg-blue-500/10 hover:text-white">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
