Hahowa lcode l2asli dyal lhero : import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SignUpButton } from "@clerk/clerk-react";
import {
  Sparkles,
  ArrowRight,
  AlertCircle,
  FileSpreadsheet,
  Lightbulb,
  TrendingUp,
  Eye,
  AlertTriangle,
  Check,
  Upload,
  FileText,
  Loader2,
  ShieldAlert,
  Lock,
  Image as ImageIcon,
  BarChart3,
  DollarSign,
  Activity,
  Target,
  Star,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Testimonials } from "@/components/Testimonials";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Facebook Ads Audit & Profit Intelligence
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Clear Net Profit Verdicts For Media Buyers & Agencies.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            Upload your Facebook Ads exports, let our AI Profit Engine factor in true COGS, and get instant financial verdicts: Scale, Optimize, or Kill.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <SignUpButton mode="modal">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
              >
                Start 7-Day Free Trial
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </SignUpButton>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="mt-6 text-sm text-slate-500"
          >
            7-day free trial · No credit card required · Cancel anytime
          </motion.p>
        </div>

        {/* REAL PRODUCT PREVIEW */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          {/* Floating Labels */}
          <div className="absolute -left-4 top-1/4 z-20 hidden lg:block">
            <div className="flex items-center gap-2 rounded-lg border border-blue-500/30 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-blue-300 shadow-xl backdrop-blur-md">
              ✨ AI Profit Engine
            </div>
          </div>
          <div className="absolute -right-4 top-1/3 z-20 hidden lg:block">
            <div className="flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-indigo-300 shadow-xl backdrop-blur-md">
              AI Account Health: 88/100
            </div>
          </div>
          <div className="absolute -left-4 bottom-1/4 z-20 hidden lg:block">
            <div className="flex items-center gap-2 rounded-lg border border-blue-500/30 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-blue-300 shadow-xl backdrop-blur-md">
              Creative Fatigue AI
            </div>
          </div>
          <div className="absolute -right-4 bottom-1/4 z-20 hidden lg:block">
            <div className="flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-indigo-300 shadow-xl backdrop-blur-md">
              Automated AI Verdicts
            </div>
          </div>

          {/* Glow behind mockup */}
          <div
            className="pointer-events-none absolute inset-0 mx-auto h-64 max-w-3xl rounded-full bg-blue-600/20"
            style={{ filter: "blur(100px)", top: "40px" }}
          />

          {/* Dashboard Mockup */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/60 px-4 py-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-blue-400/80" />
              </div>
              <span className="text-[11px] font-medium text-blue-400 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" /> AI-Powered Audit Active
              </span>
            </div>

            {/* Dashboard Content */}
            <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
              <div className="rounded-xl border border-white/5 bg-blue-500/5 p-4">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Net Profit</div>
                <div className="mt-2 text-2xl font-bold text-white">$48,915</div>
                <div className="mt-1 text-xs text-blue-300">+18.2% vs prev</div>
              </div>
              <div className="rounded-xl border border-white/5 bg-blue-500/5 p-4">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Break-even ROAS</div>
                <div className="mt-2 text-2xl font-bold text-blue-300">2.14x</div>
                <div className="mt-1 text-xs text-slate-400">Target: 3.00x</div>
              </div>
              <div className="rounded-xl border border-white/5 bg-blue-500/5 p-4">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">AI Verdict</div>
                <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-blue-500/15 px-2 py-0.5 text-sm font-semibold text-blue-300">
                  <TrendingUp className="h-3 w-3" /> SCALE
                </div>
                <div className="mt-1 text-xs text-slate-400">Lookalike · Warm</div>
              </div>
            </div>
            <div className="px-6 pb-6">
              <div className="overflow-hidden rounded-xl border border-white/5">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-950/40 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Campaign</th>
                      <th className="px-4 py-3 text-right font-medium">Spend</th>
                      <th className="px-4 py-3 text-right font-medium">Revenue</th>
                      <th className="px-4 py-3 text-right font-medium">ROAS</th>
                      <th className="px-4 py-3 text-right font-medium">AI Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Q4 Holiday Retargeting</td>
                      <td className="px-4 py-3 text-right text-slate-400">$4,280</td>
                      <td className="px-4 py-3 text-right text-slate-300">$21,300</td>
                      <td className="px-4 py-3 text-right text-blue-300">4.98x</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">SCALE</span></td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Cart Abandonment v3</td>
                      <td className="px-4 py-3 text-right text-slate-400">$3,200</td>
                      <td className="px-4 py-3 text-right text-slate-300">$5,120</td>
                      <td className="px-4 py-3 text-right text-amber-300">1.60x</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300">OPTIMIZE</span></td>
                    </tr>
                    <tr className="hover:bg-white/5">
                      <td className="px-4 py-3 font-medium text-white">Broad Audience Test</td>
                      <td className="px-4 py-3 text-right text-slate-400">$2,100</td>
                      <td className="px-4 py-3 text-right text-slate-300">$1,820</td>
                      <td className="px-4 py-3 text-right text-rose-300">0.86x</td>
                      <td className="px-4 py-3 text-right"><span className="rounded-md bg-rose-500/15 px-2 py-0.5 text-xs font-semibold text-rose-300">KILL</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SOCIAL PROOF / TRUST BAR */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
            <ShieldAlert className="h-4 w-4" />
            Trusted to protect ad spend & maximize net profit across high-scale AI audits
          </span>
        </motion.div>
      </section>

      {/* PROBLEM SECTION */}
      <section id="features" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stop Scaling Losses. Start Scaling Net Profit with AI.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { icon: DollarSign, title: "True Net Margin", desc: "Calculate your actual bottom-line profit by factoring in product COGS, shipping, and ad spend using intelligent algorithms." },
            { icon: Target, title: "Break-even & MAAC Targets", desc: "Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost without manual math." },
            { icon: ShieldAlert, title: "AI Budget Bleed Protection", desc: "Spot underperforming ad sets draining your margin before they waste your weekly budget with automated AI detection." },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/5 bg-slate-900/50 p-8 backdrop-blur-sm transition-colors hover:border-blue-500/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Creative Fatigue Analysis Mockup */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/60 px-4 py-3">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-blue-400/80" />
            </div>
            <span className="text-[11px] font-medium text-indigo-400 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> AI Creative Fatigue Analysis
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
            {[
              { name: "Ad #412 - Video A", status: "Fatigue", color: "rose", cpa: "$24.80", trueRoas: "0.9x", fatigueScore: "High" },
              { name: "Ad #418 - Static B", status: "Optimize", color: "amber", cpa: "$18.50", trueRoas: "2.4x", fatigueScore: "Medium" },
              { name: "Ad #421 - Video C", status: "Healthy", color: "blue", cpa: "$12.10", trueRoas: "4.2x", fatigueScore: "Low" },
            ].map((ad) => (
              <div key={ad.name} className="rounded-xl border border-white/5 bg-slate-950/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-500">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-white">{ad.name}</span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                      ad.color === "rose"
                        ? "bg-rose-500/15 text-rose-300"
                        : ad.color === "amber"
                        ? "bg-amber-500/15 text-amber-300"
                        : "bg-blue-500/15 text-blue-300"
                    }`}
                  >
                    {ad.status}
                  </span>
                </div>
                <div className="mt-4 flex items-end gap-1">
                  {[40, 65, 50, 80, 60, 30, 20].map((h, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-t-sm ${
                        ad.color === "rose"
                          ? "bg-rose-500/40"
                          : ad.color === "amber"
                          ? "bg-amber-500/40"
                          : "bg-blue-500/40"
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-xs text-slate-500">CPA</div>
                    <div className="text-sm font-bold text-white">{ad.cpa}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">True ROAS</div>
                    <div className="text-sm font-bold text-white">{ad.trueRoas}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Fatigue Score</div>
                    <div
                      className={`text-sm font-bold ${
                        ad.color === "rose"
                          ? "text-rose-300"
                          : ad.color === "amber"
                          ? "text-amber-300"
                          : "text-blue-300"
                      }`}
                    >
                      {ad.fatigueScore}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Bleed Protection Mockup */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/60 px-4 py-3">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-blue-400/80" />
            </div>
            <span className="text-[11px] font-medium text-blue-400 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> AI Predictive Protection
            </span>
          </div>
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white">AI Budget Bleed Protection</h3>
              <p className="mt-1 text-sm text-slate-400">Detect ad spend draining your net profit before it scales with AI intelligence.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Red Alert Card */}
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/15 text-rose-300">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Campaign: Broad Prospecting</div>
                    <div className="text-xs text-rose-300">Status: AI Budget Bleed Warning</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-950/40 px-3 py-2.5">
                  <DollarSign className="h-4 w-4 text-rose-300" />
                  <span className="text-sm font-medium text-rose-300">Loss: -$1,420 Net Profit (COGS Exceeded)</span>
                </div>
              </div>
              {/* Yellow Warning Card */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Campaign: Retargeting v2</div>
                    <div className="text-xs text-amber-300">Status: Margin Compression</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-950/40 px-3 py-2.5">
                  <AlertCircle className="h-4 w-4 text-amber-300" />
                  <span className="text-sm font-medium text-amber-300">Warning: CPA approaching Break-even ROAS</span>
                </div>
              </div>
            </div>
            {/* Supporting Features */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/5 pt-6 sm:grid-cols-3">
              {[
                "Instant AI detection of profit-draining campaigns",
                "True COGS & MAAC threshold tracking",
                "Stop burning ad spend on unviable creatives",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                    <Check className="h-3 w-3 text-blue-300" />
                  </div>
                  <span className="text-sm font-medium text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Three steps to complete financial clarity with AI.
          </h2>
        </div>
        <div className="relative mt-20 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-blue-500/0 via-blue-500/30 to-blue-500/0 md:block" />

          {[
            {
              step: "01",
              title: "Upload Your Data",
              desc: "Import your Facebook Ads export CSV.",
              mockup: (
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-slate-900/60 shadow-lg">
                  <div className="flex flex-col items-center justify-center gap-3 border-b border-white/5 bg-slate-950/40 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <Upload className="h-6 w-6" />
                    </div>
                    <SignUpButton mode="modal">
                      <Button
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                      >
                        Upload CSV
                      </Button>
                    </SignUpButton>
                  </div>
                  <div className="space-y-2 p-4">
                    {["facebook_ads_export_oct.csv", "campaign_data_q3.csv"].map((file) => (
                      <div key={file} className="flex items-center gap-2 rounded-lg bg-slate-950/40 px-3 py-2 text-xs text-slate-300">
                        <FileText className="h-4 w-4 text-blue-400" />
                        {file}
                        <Check className="ml-auto h-3.5 w-3.5 text-blue-300" />
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              step: "02",
              title: "AI Analysis",
              desc: "Our AI Profit Engine calculates true COGS, Net Margin, and campaign health.",
              mockup: (
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-slate-900/60 shadow-lg">
                  <div className="flex flex-col items-center justify-center gap-3 border-b border-white/5 bg-slate-950/40 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <BadgeCheck className="h-7 w-7" />
                    </div>
                    <span className="text-sm font-semibold text-blue-300">AI Net Margin Calculated</span>
                  </div>
                  <div className="space-y-2 p-4 text-xs">
                    <div className="flex items-center justify-between rounded-lg bg-slate-950/40 px-3 py-2 text-slate-300">
                      <span>Revenue</span>
                      <span className="font-semibold text-white">$21,300</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-950/40 px-3 py-2 text-slate-300">
                      <span>- COGS</span>
                      <span className="font-semibold text-white">$8,520</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-950/40 px-3 py-2 text-slate-300">
                      <span>- Ad Spend</span>
                      <span className="font-semibold text-white">$4,280</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-blue-500/10 px-3 py-2 text-blue-300">
                      <span className="font-semibold">Net Profit</span>
                      <span className="font-bold">$8,500</span>
                    </div>
                  </div>
                </div>
              ),
            },
            {
              step: "03",
              title: "Automated Verdicts",
              desc: "Get instant AI verdicts: SCALE, OPTIMIZE, or KILL.",
              mockup: (
                <div className="mt-6 space-y-2 rounded-xl border border-white/10 bg-slate-900/60 p-4 shadow-lg">
                  <div className="flex items-center justify-between rounded-lg bg-blue-500/10 px-3 py-3">
                    <span className="text-sm font-medium text-white">Q4 Retargeting</span>
                    <span className="rounded-md bg-blue-500/20 px-2 py-1 text-xs font-bold text-blue-300">SCALE</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-amber-500/10 px-3 py-3">
                    <span className="text-sm font-medium text-white">Cart Abandonment</span>
                    <span className="rounded-md bg-amber-500/20 px-2 py-1 text-xs font-bold text-amber-300">OPTIMIZE</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-rose-500/10 px-3 py-3">
                    <span className="text-sm font-medium text-white">Broad Audience</span>
                    <span className="rounded-md bg-rose-500/20 px-2 py-1 text-xs font-bold text-rose-300">KILL</span>
                  </div>
                </div>
              ),
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/30 bg-slate-950 text-xl font-bold text-blue-400 shadow-lg shadow-blue-500/20">
                {item.step}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">{item.desc}</p>
              {item.mockup}
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINANCIAL VERDICT ENGINE SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI-Driven Financial Verdicts For Every Campaign.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: "SCALE",
              desc: "For campaigns that are profitable and exceed your financial target.",
              color: "blue",
              icon: TrendingUp,
              bullets: ["Net Margin > 20%", "True ROAS > Break-even ROAS", "Positive Profit per Order"],
            },
            {
              title: "OPTIMIZE",
              desc: "For campaigns that show potential but operate on thin margins.",
              color: "amber",
              icon: Eye,
              bullets: ["Break-even Zone", "High Volume / Thin Margins", "COGS Efficiency Warning"],
            },
            {
              title: "KILL",
              desc: "For campaigns destroying net profit after accounting for COGS.",
              color: "rose",
              icon: AlertTriangle,
              bullets: ["Negative Net Profit", "Ad Spend > MAAC (Max Acquisition Cost)", "Unsustainable ROAS"],
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl border p-8 backdrop-blur-sm ${
                card.color === "blue"
                  ? "border-blue-500/20 bg-blue-500/5"
                  : card.color === "amber"
                  ? "border-amber-500/20 bg-amber-500/5"
                  : "border-rose-500/20 bg-rose-500/5"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  card.color === "blue"
                    ? "bg-blue-500/15 text-blue-300"
                    : card.color === "amber"
                    ? "bg-amber-500/15 text-amber-300"
                    : "bg-rose-500/15 text-rose-300"
                }`}
              >
                <card.icon className="h-6 w-6" />
              </div>
              <h3
                className={`mt-6 text-2xl font-bold ${
                  card.color === "blue"
                    ? "text-blue-300"
                    : card.color === "amber"
                    ? "text-amber-300"
                    : "text-rose-300"
                }`}
              >
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>

              <div className="mt-6 space-y-3 border-t border-white/5 pt-6">
                {card.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-3">
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        card.color === "blue"
                          ? "bg-blue-500/15"
                          : card.color === "amber"
                          ? "bg-amber-500/15"
                          : "bg-rose-500/15"
                      }`}
                    >
                      <Check
                        className={`h-3 w-3 ${
                          card.color === "blue"
                            ? "text-blue-300"
                            : card.color === "amber"
                            ? "text-amber-300"
                            : "text-rose-300"
                        }`}
                      />
                    </div>
                    <span className="text-sm font-medium text-slate-300">{bullet}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION — placed AFTER Features, BEFORE Pricing */}
      <Testimonials />

      {/* PRICING SECTION */}
      <section id="pricing" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One Plan. Unlimited Scale.
          </h2>
        </div>

        {/* Billing Toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className={`text-sm font-medium transition-colors ${billingCycle === "monthly" ? "text-white" : "text-slate-500"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")}
            className="relative h-7 w-14 rounded-full border border-blue-500/30 bg-slate-900 transition-colors"
          >
            <div
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/50 transition-transform duration-300 ${
                billingCycle === "annual" ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
          <span className={`text-sm font-medium transition-colors ${billingCycle === "annual" ? "text-white" : "text-slate-500"}`}>
            Annual <span className="ml-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-300">Save 20%</span>
          </span>
        </div>

        <div className="mx-auto mt-20 max-w-md">
          <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-slate-900/50 p-8 shadow-2xl shadow-blue-500/10 backdrop-blur-sm">
            <div
              className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-40 w-3/4 rounded-full bg-blue-600/20"
              style={{ filter: "blur(80px)" }}
            />
            <div className="relative">
              <h3 className="text-xl font-semibold text-white">ROASify Pro</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-serif text-5xl font-bold text-white">
                  ${billingCycle === "monthly" ? "99" : "79"}
                </span>
                <span className="text-lg text-slate-400">/ month</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {billingCycle === "monthly" ? "Billed monthly" : "Billed annually at $948/year"}
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Unlimited Facebook Ad Accounts & Client Stores",
                  "Unlimited CSV Data Exports",
                  "True Net Margin & Product COGS Analysis",
                  "AI-Powered Automated Scale, Optimize, & Kill Verdicts",
                  "Real-Time AI Budget Bleed Protection & Alerts",
                  "Custom Break-even ROAS & MAAC Thresholds",
                  "AI Creative Fatigue Tracker",
                  "Priority Email & Chat Support",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                      <Check className="h-3 w-3 text-blue-300" />
                    </div>
                    <span className="text-sm text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="mt-8 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                  style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
                >
                  Start 7-Day Free Trial
                </Button>
              </SignUpButton>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <Lock className="h-3 w-3" />
                Secure checkout powered by Lemon Squeezy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-12 space-y-4">
          {[
            { q: "How does ROASify calculate true net margin?", a: "We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign, not surface-level ROAS." },
            { q: "Do I need to connect Facebook API or grant account access?", a: "No. ROASify works directly with Facebook Ads CSV exports. No complex API integrations, pixel setups, or client account permissions required." },
            { q: "How does Budget Bleed Protection work?", a: "Our AI automatically flags campaigns where your Cost Per Acquisition (CPA) exceeds your Break-even ROAS or Max Allowable Acquisition Cost (MAAC)." },
            { q: "Can I use ROASify for multiple clients or ad accounts?", a: "Yes! You can upload and analyze exports from unlimited Facebook ad accounts and client stores under your single subscription." },
          ].map((item, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/5 bg-slate-900/50 backdrop-blur-sm transition-colors hover:border-blue-500/20"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <h3 className="text-lg font-semibold text-white">{item.q}</h3>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-blue-400 transition-transform duration-300 ${
                    openFaq === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Helper Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-400">
            Have a specific question? Contact our priority support at{" "}
            <a href="mailto:support@roasify.com" className="font-medium text-blue-400 underline-offset-4 hover:text-blue-300 hover:underline">
              support@roasify.com
            </a>
          </p>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-900/40 px-8 py-16 text-center backdrop-blur-sm">
          <div
            className="pointer-events-none absolute inset-0 mx-auto h-64 w-1/2 rounded-full bg-blue-600/20"
            style={{ filter: "blur(120px)" }}
          />
          <div className="relative">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to see your true AI profitability?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              Join media buyers and agencies who stopped guessing and started scaling with AI precision.
            </p>
            <div className="mt-8 flex justify-center">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                  style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
                >
                  Start 7-Day Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </SignUpButton>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              7-day free trial · No credit card required · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
                  <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  ROAS<span className="text-blue-400">ify</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                AI-powered Facebook Ads profitability analysis for performance marketers and agencies.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#features" className="text-sm text-slate-400 transition-colors hover:text-blue-300">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-sm text-slate-400 transition-colors hover:text-blue-300">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-sm text-slate-400 transition-colors hover:text-blue-300">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="mailto:support@roasify.com" className="text-sm text-slate-400 transition-colors hover:text-blue-300">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-4 space-y-3">
                {["Terms of Service", "Privacy Policy", "Refund Policy"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 transition-colors hover:text-blue-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} ROASify. All rights reserved. Payments securely processed by Lemon Squeezy.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

