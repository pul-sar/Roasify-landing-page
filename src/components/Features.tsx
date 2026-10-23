import { motion } from "framer-motion";
import {
  ArrowDown,
  DollarSign,
  Gauge,
  ShoppingCart,
  TrendingUp,
  Eye,
  AlertTriangle,
  ShieldCheck,
  FileText,
  Users,
  Target,
  Building,
  Sparkles,
  Bot,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Features() {
  return (
    <>
      {/* TRUE PROFITABILITY SECTION */}
      <section id="features" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI Net Margin Engine
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Revenue isn’t profit.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              See what your Facebook campaigns are actually generating after true COGS with AI accuracy.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              ROASify helps media buyers evaluate Facebook Ads campaign performance using true bottom-line profitability, not surface-level revenue alone.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Revenue", icon: DollarSign },
                { label: "COGS", icon: ShoppingCart },
                { label: "AI Net Profit", icon: Gauge },
                { label: "Profit / Order", icon: TrendingUp },
                { label: "Break-even ROAS", icon: Target },
                { label: "AOV Target", icon: DollarSign },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-lg border border-white/5 bg-slate-900/50 px-4 py-3">
                  <item.icon className="h-5 w-5 text-blue-400" />
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
              {/* Flow Visual */}
              <div className="flex flex-col items-center gap-4">
                {/* Revenue */}
                <div className="w-full rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-center">
                  <div className="text-xs uppercase tracking-wider text-blue-300">Revenue</div>
                  <div className="mt-1 text-2xl font-bold text-white">$100,545</div>
                </div>
                <ArrowDown className="h-6 w-6 text-slate-500" />
                {/* COGS */}
                <div className="w-full rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
                  <div className="text-xs uppercase tracking-wider text-amber-300">COGS</div>
                  <div className="mt-1 text-2xl font-bold text-white">-$32,400</div>
                </div>
                <ArrowDown className="h-6 w-6 text-slate-500" />
                {/* Net Profit */}
                <div className="w-full rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-center shadow-lg shadow-blue-500/10">
                  <div className="text-xs uppercase tracking-wider text-blue-300 flex items-center justify-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" /> AI Net Profit
                  </div>
                  <div className="mt-1 text-2xl font-bold text-blue-300">$48,915</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CAMPAIGN INTELLIGENCE SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
              <div className="border-b border-white/5 px-4 py-3 text-sm font-medium text-white flex items-center justify-between">
                <span>Multi-Campaign Comparative Matrix</span>
                <span className="text-xs font-semibold text-blue-400 flex items-center gap-1">
                  <Bot className="h-3.5 w-3.5" /> AI Audit Matrix
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-950/40 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Campaign</th>
                      <th className="px-4 py-3 text-right font-medium">Net Profit</th>
                      <th className="px-4 py-3 text-right font-medium">CPA</th>
                      <th className="px-4 py-3 text-right font-medium">AOV</th>
                      <th className="px-4 py-3 text-right font-medium">AI Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Lookalike · Warm</td>
                      <td className="px-4 py-3 text-right text-blue-300">$23,500</td>
                      <td className="px-4 py-3 text-right text-slate-400">$1.92</td>
                      <td className="px-4 py-3 text-right text-slate-400">$89</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">SCALE</span></td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Q4 Holiday Retargeting</td>
                      <td className="px-4 py-3 text-right text-blue-300">$12,100</td>
                      <td className="px-4 py-3 text-right text-slate-400">$2.40</td>
                      <td className="px-4 py-3 text-right text-slate-400">$75</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">SCALE</span></td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Spring Collection Launch</td>
                      <td className="px-4 py-3 text-right text-amber-300">$1,200</td>
                      <td className="px-4 py-3 text-right text-slate-400">$3.80</td>
                      <td className="px-4 py-3 text-right text-slate-400">$60</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300">OPTIMIZE</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="order-1 lg:order-2">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              See every Facebook campaign side by side with AI insights.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Stop digging through spreadsheets to find your winning ads.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              ROASify's AI engine makes campaign-level decisions instant and actionable at a glance.
            </p>
            <div className="mt-8 space-y-3">
              {["Net Profit", "Profit / Order", "CPA", "AOV", "CTR", "Scaling Boost", "Projected AI Profit", "Automated Verdict"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-400" style={{ boxShadow: "0 0 6px rgba(96,165,250,0.8)" }} />
                  <span className="text-sm font-medium text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SCALE / OPTIMIZE / KILL SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Automated Decision Engine
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Know what to do with every campaign.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { title: "SCALE", desc: "For campaigns that are profitable and showing strong AI performance signals.", color: "blue", icon: TrendingUp },
            { title: "OPTIMIZE", desc: "For campaigns that have potential but need algorithmic margin improvement.", color: "amber", icon: Eye },
            { title: "KILL", desc: "For campaigns that are destroying budget or profitability before wasting capital.", color: "rose", icon: AlertTriangle },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl border p-8 backdrop-blur-sm ${
                card.color === "blue" ? "border-blue-500/20 bg-blue-500/5" :
                card.color === "amber" ? "border-amber-500/20 bg-amber-500/5" :
                "border-rose-500/20 bg-rose-500/5"
              }`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                card.color === "blue" ? "bg-blue-500/15 text-blue-300" :
                card.color === "amber" ? "bg-amber-500/15 text-amber-300" :
                "bg-rose-500/15 text-rose-300"
              }`}>
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className={`mt-6 text-2xl font-bold ${
                card.color === "blue" ? "text-blue-300" :
                card.color === "amber" ? "text-amber-300" :
                "text-rose-300"
              }`}>{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CREATIVE FATIGUE SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Creative Fatigue Index
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Catch creative fatigue with AI before it burns your budget.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Monitor creative performance signals and identify underperforming or fatigued ads before they continue consuming budget.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <h3 className="text-sm font-semibold text-white">AI Creative Performance & Fatigue Analysis</h3>
                <span className="text-xs text-blue-400 font-semibold">Real-Time AI</span>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  { label: "CTR", value: "1.8%", status: "Healthy", color: "text-blue-300" },
                  { label: "CVR", value: "2.1%", status: "Healthy", color: "text-blue-300" },
                  { label: "Hook Rate", value: "3.2s", status: "Optimize", color: "text-amber-300" },
                  { label: "Video Retention", value: "42%", status: "Healthy", color: "text-blue-300" },
                  { label: "Frequency AI Alert", value: "3.8", status: "Fatigued", color: "text-rose-300" },
                ].map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0">
                    <span className="text-sm text-slate-400">{metric.label}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-white">{metric.value}</span>
                      <span className={`w-20 text-right text-xs font-medium ${metric.color}`}>{metric.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DATA QUALITY / QUARANTINE SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Don’t let bad data corrupt your AI decisions.
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            ROASify identifies suspicious, corrupted or incomplete Facebook campaign data and separates it from reliable performance data.
          </p>
        </div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto mt-16 max-w-4xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">Valid Campaigns</h3>
              <p className="mt-2 text-sm text-slate-400">Analyzed by AI & ready for action.</p>
              <div className="mt-4 text-3xl font-bold text-blue-300">12</div>
            </div>
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">Quarantined Campaigns</h3>
              <p className="mt-2 text-sm text-slate-400">Separated to protect your AI analysis.</p>
              <div className="mt-4 text-3xl font-bold text-amber-300">2</div>
            </div>
          </div>
          <p className="mt-8 text-center text-sm font-medium text-slate-300">
            Protect your AI analysis from bad inputs.
          </p>
        </motion.div>
      </section>

      {/* REPORTING SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-400" />
                  <span className="text-sm font-semibold text-white">Executive AI PDF Report</span>
                </div>
                <span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">PDF Export</span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Agency / Auditor Name</span>
                  <span className="font-medium text-white">AdVantage Media</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Audit Date Range</span>
                  <span className="font-medium text-white">Oct 01 - Oct 31, 2026</span>
                </div>
                <div className="border-t border-white/5 pt-3">
                  <div className="text-sm text-slate-400">AI Strategic Notes & Recommendations</div>
                  <p className="mt-1 text-sm text-slate-300">Scale Lookalike audiences, refresh creatives for Q4 Holiday, pause underperforming retargeting via AI recommendations.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="order-1 lg:order-2">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Turn your AI analysis into a client-ready report.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Generate a professional Facebook Ads performance report with AI insights for clients, internal reviews, or campaign planning.
            </p>
            <ul className="mt-8 space-y-3">
              {["Agency / Auditor Name", "Audit Date Range", "AI Strategic Notes & Recommendations", "Executive AI performance summary", "PDF export"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-400" style={{ boxShadow: "0 0 6px rgba(96,165,250,0.8)" }} />
                  <span className="text-sm font-medium text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for people who manage Facebook Ads.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { icon: Target, title: "Media Buyers", desc: "Quickly identify where Facebook ad budget should be scaled or reduced using AI verdicts." },
            { icon: TrendingUp, title: "Performance Marketers", desc: "Understand true Facebook Ads campaign profitability beyond surface-level ROAS." },
            { icon: Building, title: "Agencies", desc: "Turn Facebook Ads audits into professional AI-backed client-ready reports." },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/5 bg-slate-900/50 p-8 text-center backdrop-blur-sm transition-colors hover:border-blue-500/30"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
