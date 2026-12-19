import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  FileText,
  TrendingUp,
  Check,
  Upload,
  ShieldAlert,
  Lock,
  DollarSign,
  Target,
  ChevronDown,
  BadgeCheck,
  AlertTriangle,
  Activity,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Testimonials } from "@/components/Testimonials";
import type { CheckoutPlanSelection } from "@/App";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const PRICE_IDS = {
  starterMonthly: import.meta.env.VITE_PADDLE_PRICE_STARTER_MONTHLY || "",
  proMonthly:
    import.meta.env.VITE_PADDLE_PRICE_PRO_MONTHLY ||
    "pri_01m7g7t5nd4z9r0vv62v97qgrx",
  scaleMonthly: import.meta.env.VITE_PADDLE_PRICE_SCALE_MONTHLY || "",
  proAnnual: import.meta.env.VITE_PADDLE_PRICE_PRO_ANNUAL || "",
  scaleAnnual: import.meta.env.VITE_PADDLE_PRICE_SCALE_ANNUAL || "",
};

const CHECKOUT_STORAGE_KEY = "scaleflow_selected_checkout";

interface HeroProps {
  onSelectPlan?: (plan: CheckoutPlanSelection) => void;
}

export function Hero({ onSelectPlan }: HeroProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isAnnual, setIsAnnual] = useState(false); // Toggle for Monthly / Annual Plans

  const persistAndNavigateToSignUp = (selection: CheckoutPlanSelection) => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(selection));
    }
    if (onSelectPlan) {
      onSelectPlan(selection);
      return;
    }
    window.history.pushState({}, "", "/signup");
    window.dispatchEvent(new Event("popstate"));
  };

  const handleScrollToPricing = () => {
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth" });
    } else {
      persistAndNavigateToSignUp({ mode: "trial" });
    }
  };

  const handleStartTrial = (
    planKey: CheckoutPlanSelection["planKey"] = "starter",
    priceId?: string
  ) => {
    persistAndNavigateToSignUp({
      planKey,
      priceId: priceId || PRICE_IDS.starterMonthly || undefined,
      mode: "trial",
    });
  };

  const handleBuyNow = (
    priceIdParam?: string,
    planKey?: CheckoutPlanSelection["planKey"]
  ) => {
    const resolvedPriceId = priceIdParam || undefined;
    persistAndNavigateToSignUp({
      planKey,
      priceId: resolvedPriceId,
      mode: resolvedPriceId ? "direct" : "trial",
    });
  };

  return (
    <>
      {/* HERO SECTION - Increased top padding to ensure ample clearance below the fixed navbar */}
      <section className="relative mx-auto max-w-7xl px-6 pt-52 pb-12 lg:px-8 lg:pt-64">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Real-Time Ad Fatigue Detection & Profit Intelligence
            </span>
          </motion.div>

          {/* H1 - Primary High-Volume Keyword */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            The Ultimate{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Facebook Ads Analytics Software
            </span>
          </motion.h1>

          {/* H2 - Secondary High-Intent Keywords */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            ScaleFlow is the powerful <strong>E-commerce Profit Tracker</strong> and{" "}
            <strong>ROAS Tracking Software</strong> built to stop ad spend bleed, automate true net
            margins, and scale your brand.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={handleScrollToPricing}
              className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
              style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
            >
              Start 3-Day Free Trial
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="mt-6 text-sm text-slate-500"
          >
            3-day free trial · Credit card required · Cancel anytime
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
          <div
            className="pointer-events-none absolute inset-0 mx-auto h-64 max-w-3xl rounded-full bg-blue-600/20"
            style={{ filter: "blur(100px)", top: "40px" }}
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl p-5 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/60 px-4 py-3 -mx-5 -mt-5 sm:-mx-8 sm:-mt-8 mb-6">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-blue-400/80" />
              </div>
              <span className="text-[11px] font-medium text-blue-400 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" /> AI-Powered Audit Active
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 mb-8 md:grid-cols-3">
              <div className="rounded-xl border border-white/5 bg-slate-950/50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Net Profit
                </div>
                <div className="mt-2 text-3xl font-extrabold text-white tracking-tight">$48,915</div>
                <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  ↑ +18.2% vs prev
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Break-even ROAS
                </div>
                <div className="mt-2 text-3xl font-extrabold text-blue-400 tracking-tight">2.14x</div>
                <div className="mt-1.5 text-xs text-slate-400 font-medium">Target: 3.00x</div>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  AI Verdict
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3 py-1 text-sm font-bold text-emerald-300 border border-emerald-500/30">
                  <TrendingUp className="h-4 w-4" /> SCALE
                </div>
                <div className="mt-1.5 text-xs text-slate-400 font-medium">Lookalike · Warm</div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/40">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900/60 text-xs uppercase tracking-wider text-slate-400 border-b border-white/5">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Campaign</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Spend</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Revenue</th>
                    <th className="px-5 py-3.5 text-right font-semibold">ROAS</th>
                    <th className="px-5 py-3.5 text-right font-semibold">AI Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 font-semibold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                      Q4 Holiday Retargeting
                    </td>
                    <td className="px-5 py-4 text-right text-slate-400">$4,280</td>
                    <td className="px-5 py-4 text-right text-slate-200 font-medium">$21,300</td>
                    <td className="px-5 py-4 text-right font-bold text-emerald-400">4.98x</td>
                    <td className="px-5 py-4 text-right">
                      <span className="rounded-md bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 text-xs font-bold text-emerald-300">
                        SCALE
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 font-semibold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      Cart Abandonment v3
                    </td>
                    <td className="px-5 py-4 text-right text-slate-400">$3,200</td>
                    <td className="px-5 py-4 text-right text-slate-200 font-medium">$5,120</td>
                    <td className="px-5 py-4 text-right font-bold text-amber-400">1.60x</td>
                    <td className="px-5 py-4 text-right">
                      <span className="rounded-md bg-amber-500/20 border border-amber-500/30 px-2.5 py-1 text-xs font-bold text-amber-300">
                        OPTIMIZE
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 font-semibold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                      Broad Audience Test
                    </td>
                    <td className="px-5 py-4 text-right text-slate-400">$2,100</td>
                    <td className="px-5 py-4 text-right text-slate-200 font-medium">$1,820</td>
                    <td className="px-5 py-4 text-right font-bold text-rose-400">0.86x</td>
                    <td className="px-5 py-4 text-right">
                      <span className="rounded-md bg-rose-500/20 border border-rose-500/30 px-2.5 py-1 text-xs font-bold text-rose-300">
                        KILL
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-300 shadow-sm">
              🛡️ TRUSTED TO PROTECT AD SPEND & MAXIMIZE NET PROFIT ACROSS HIGH-SCALE AI AUDITS
            </span>
          </div>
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
            {
              icon: DollarSign,
              title: "True Net Margin",
              desc: "Calculate your actual bottom-line profit by factoring in product COGS, shipping, and ad spend using intelligent algorithms.",
            },
            {
              icon: Target,
              title: "Break-even & MAAC Targets",
              desc: "Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost without manual math.",
            },
            {
              icon: ShieldAlert,
              title: "AI Budget Bleed Protection",
              desc: "Spot underperforming ad sets draining your margin before they waste your weekly budget with automated AI detection.",
            },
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

        {/* AI Creative Fatigue Analysis */}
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
              {
                name: "Ad #412 - Video A",
                status: "Fatigue",
                color: "rose",
                cpa: "$24.80",
                trueRoas: "0.9x",
                fatigueScore: "High",
              },
              {
                name: "Ad #418 - Static B",
                status: "Optimize",
                color: "amber",
                cpa: "$18.50",
                trueRoas: "2.4x",
                fatigueScore: "Medium",
              },
              {
                name: "Ad #421 - Video C",
                status: "Healthy",
                color: "blue",
                cpa: "$12.10",
                trueRoas: "4.2x",
                fatigueScore: "Low",
              },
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

        {/* AI Budget Bleed Protection */}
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
              <p className="mt-1 text-sm text-slate-400">
                Detect ad spend draining your net profit before it scales with AI intelligence.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                  <span className="text-sm font-medium text-rose-300">
                    Loss: -$1,420 Net Profit (COGS Exceeded)
                  </span>
                </div>
              </div>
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
                  <span className="text-sm font-medium text-amber-300">
                    Warning: CPA approaching Break-even ROAS
                  </span>
                </div>
              </div>
            </div>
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
                    <Button
                      onClick={() => handleStartTrial("starter", PRICE_IDS.starterMonthly)}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                    >
                      Upload CSV
                    </Button>
                  </div>
                  <div className="space-y-2 p-4">
                    {["facebook_ads_export_oct.csv", "campaign_data_q3.csv"].map((file) => (
                      <div
                        key={file}
                        className="flex items-center gap-2 rounded-lg bg-slate-950/40 px-3 py-2 text-xs text-slate-300"
                      >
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
                    <span className="text-sm font-semibold text-blue-300">
                      AI Net Margin Calculated
                    </span>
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
                    <span className="rounded-md bg-blue-500/20 px-2 py-1 text-xs font-bold text-blue-300">
                      SCALE
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-amber-500/10 px-3 py-3">
                    <span className="text-sm font-medium text-white">Cart Abandonment</span>
                    <span className="rounded-md bg-amber-500/20 px-2 py-1 text-xs font-bold text-amber-300">
                      OPTIMIZE
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-rose-500/10 px-3 py-3">
                    <span className="text-sm font-medium text-white">Broad Audience</span>
                    <span className="rounded-md bg-rose-500/20 px-2 py-1 text-xs font-bold text-rose-300">
                      KILL
                    </span>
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

      {/* AI-Driven Financial Verdicts */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI-Driven Financial Verdicts For Every Campaign.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              icon: TrendingUp,
              title: "SCALE",
              desc: "For campaigns that are profitable and exceed your financial target.",
              color: "blue",
              points: ["Net Margin > 20%", "True ROAS > Break-even ROAS", "Positive Profit per Order"],
            },
            {
              icon: Target,
              title: "OPTIMIZE",
              desc: "For campaigns that show potential but operate on thin margins.",
              color: "amber",
              points: ["Break-even Zone", "High Volume / Thin Margins", "COGS Efficiency Warning"],
            },
            {
              icon: AlertTriangle,
              title: "KILL",
              desc: "For campaigns destroying net profit after accounting for COGS.",
              color: "rose",
              points: [
                "Negative Net Profit",
                "Ad Spend > MAAC (Max Acquisition Cost)",
                "Unsustainable ROAS",
              ],
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl border p-8 backdrop-blur-sm transition-colors ${
                card.color === "blue"
                  ? "border-blue-500/30 bg-blue-950/20"
                  : card.color === "amber"
                  ? "border-amber-500/30 bg-amber-950/20"
                  : "border-rose-500/30 bg-rose-950/20"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  card.color === "blue"
                    ? "bg-blue-500/15 text-blue-400"
                    : card.color === "amber"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-rose-500/15 text-rose-400"
                }`}
              >
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white tracking-wide">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>

              <div className="mt-8 space-y-3 border-t border-white/5 pt-6">
                {card.points.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        card.color === "blue"
                          ? "bg-blue-500/15 text-blue-300"
                          : card.color === "amber"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-xs font-medium text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <Testimonials />

      {/* PRICING SECTION - Updated with Clean ScaleFlow Branding & High-Ticket Positioning */}
      <section id="pricing" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Flexible Plans. Unlimited Scale.
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Choose the plan that fits your scale. Upgrade anytime.
          </p>

          {/* MONTHLY / ANNUAL SLIDE TOGGLE */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 p-1.5 backdrop-blur-md">
            <button
              onClick={() => setIsAnnual(false)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                !isAnnual
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAnnual
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Annual Billing
              <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                Save ~20%
              </span>
            </button>
          </div>
        </div>

        {/* PLANS GRID */}
        <div
          className={`mx-auto mt-16 grid grid-cols-1 gap-8 max-w-7xl items-stretch ${
            isAnnual ? "lg:grid-cols-2 max-w-5xl" : "lg:grid-cols-3"
          }`}
        >
          {!isAnnual ? (
            <>
              {/* 1. STARTER PLAN ($59/mo) */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-slate-700">
                <div>
                  <h3 className="text-xl font-semibold text-white">Starter Media Buyer</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-bold text-white">$59</span>
                    <span className="text-lg text-slate-400">/ month</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Billed monthly</p>

                  <ul className="mt-8 space-y-4">
                    {[
                      "1 User Seat",
                      "Up to 5 Active Ad Accounts / Client Stores",
                      "AI Media Buyer Copilot (20 Queries / month)",
                      "High-Speed CSV Engine",
                      "Budget Bleed Protection & Alerts",
                      "Automated Break-even ROAS & Net Margin Calculator",
                      "Core AI Scale, Optimize & Kill Verdicts",
                      "Up to 5 CSV / PDF Exports per month",
                      "Executive PDF Reports (ScaleFlow Branded Header)",
                      "30-Day Rolling Data History Range",
                      "Standard Email Support",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                          <Check className="h-3 w-3 text-blue-300" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    onClick={() => handleStartTrial("starter", PRICE_IDS.starterMonthly)}
                    className="w-full bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 cursor-pointer"
                  >
                    Get Started Basic
                  </Button>
                </div>
              </div>

              {/* 2. PRO PLAN MONTHLY ($99/mo) */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-blue-500/30">
                <div>
                  <h3 className="text-xl font-semibold text-white">ScaleFlow Pro Monthly</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-bold text-white">$99</span>
                    <span className="text-lg text-slate-400">/ month</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Billed monthly</p>

                  <ul className="mt-8 space-y-4">
                    {[
                      "Everything included in Starter Plan",
                      "1 User Seat",
                      "Up to 25 Active Facebook Ad Accounts & Client Stores",
                      "AI Media Buyer Copilot (600 Queries / month)",
                      "AI Creative Fatigue & Burnout Predictor",
                      "Interactive AI Verdict Logic & Deep Explanations",
                      "Smart Budget Reallocation & ROI Simulator",
                      "Multi-Campaign Comparative Matrix",
                      "True Net Margin & Product COGS Analysis",
                      "Real-Time AI Budget Bleed Protection & Alerts",
                      "Custom Agency-Branded PDF Report Customization & Printing",
                      "Unlimited CSV Data Exports",
                      "1-Year Data History Range",
                      "Priority Email Support",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                          <Check className="h-3 w-3 text-blue-300" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    onClick={() => handleBuyNow(PRICE_IDS.proMonthly, "pro")}
                    className="w-full bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 cursor-pointer"
                  >
                    Choose Monthly
                  </Button>
                </div>
              </div>

              {/* 3. SCALE PLAN MONTHLY ($249/mo) */}
              <div className="relative overflow-hidden rounded-2xl border border-purple-500/60 shadow-purple-500/20 ring-1 ring-purple-500/50 bg-slate-900 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300">
                <div className="absolute top-0 right-0">
                  <span className="inline-flex items-center gap-1 rounded-bl-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    <Sparkles className="h-3.5 w-3.5" /> AGENCY CHOICE
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">Scale / Agency Plan</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-bold text-white">$249</span>
                    <span className="text-lg text-slate-400">/ mo</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Billed monthly</p>

                  <ul className="mt-8 space-y-4">
                    {[
                      "Full access to ScaleFlow Enterprise Suite",
                      "Up to 50 Active Ad Accounts & Client Stores",
                      "AI Media Buyer Copilot (3,000 Queries / month)",
                      "AI Creative Fatigue & Burnout Predictor",
                      "Interactive AI Verdict Logic & Deep Explanations",
                      "Smart Budget Reallocation & ROI Simulator",
                      "Multi-Campaign Comparative Matrix",
                      "True Net Margin & Multi-Store COGS Management",
                      "Real-Time AI Budget Bleed Protection & Alerts",
                      "Custom Agency-Branded PDF Report Customization & Printing",
                      "Unlimited CSV Data Exports",
                      "Team Collaboration (Up to 5 Team Members)",
                      "3-Year Data Archive Range",
                      "VIP Priority Support & Direct Assistance",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/15">
                          <Check className="h-3 w-3 text-purple-300" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    onClick={() => handleBuyNow(PRICE_IDS.scaleMonthly, "scale")}
                    className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-400 hover:to-indigo-500 cursor-pointer shadow-lg shadow-purple-500/30"
                  >
                    Get Scale Plan
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <Lock className="h-3 w-3" />
                    Secure checkout powered by Paddle
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 1. PRO PLAN ANNUAL ($79/mo) */}
              <div className="relative overflow-hidden rounded-2xl border border-blue-500/60 shadow-blue-500/20 ring-1 ring-blue-500/50 bg-slate-900 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300">
                <div className="absolute top-0 right-0">
                  <span className="inline-flex items-center gap-1 rounded-bl-xl bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    <Sparkles className="h-3.5 w-3.5" /> BEST VALUE
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">ScaleFlow Pro Annual</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-bold text-white">$79</span>
                    <span className="text-lg text-slate-400">/ month</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Billed annually at $948/year</p>

                  <ul className="mt-8 space-y-4">
                    {[
                      "Everything included in Starter Plan",
                      "1 User Seat",
                      "Up to 25 Active Facebook Ad Accounts & Client Stores",
                      "AI Media Buyer Copilot (1,200 Queries / month)",
                      "AI Creative Fatigue & Burnout Predictor",
                      "Interactive AI Verdict Logic & Deep Explanations",
                      "Smart Budget Reallocation & ROI Simulator",
                      "Multi-Campaign Comparative Matrix",
                      "True Net Margin & Product COGS Analysis",
                      "Real-Time AI Budget Bleed Protection & Alerts",
                      "Custom Agency-Branded PDF Report Customization & Printing",
                      "Unlimited CSV Data Exports",
                      "Save $240 compared with monthly billing",
                      "One annual payment instead of 12 monthly payments",
                      "1-Year Data History Range",
                      "Priority Email Support",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                          <Check className="h-3 w-3 text-blue-300" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    onClick={() => handleBuyNow(PRICE_IDS.proAnnual, "pro")}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer shadow-lg shadow-blue-500/40"
                  >
                    Claim Annual Discount
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <Lock className="h-3 w-3" />
                    Secure checkout powered by Paddle
                  </p>
                </div>
              </div>

              {/* 2. SCALE PLAN ANNUAL ($219/mo) */}
              <div className="relative overflow-hidden rounded-2xl border border-purple-500/60 shadow-purple-500/20 ring-1 ring-purple-500/50 bg-slate-900 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300">
                <div className="absolute top-0 right-0">
                  <span className="inline-flex items-center gap-1 rounded-bl-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    <Sparkles className="h-3.5 w-3.5" /> AGENCY ANNUAL
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">Scale / Agency Plan</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-serif text-5xl font-bold text-white">$219</span>
                    <span className="text-lg text-slate-400">/ mo</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Billed annually at $2,628/year</p>

                  <ul className="mt-8 space-y-4">
                    {[
                      "Full access to ScaleFlow Enterprise Suite",
                      "Up to 50 Active Ad Accounts & Client Stores",
                      "AI Media Buyer Copilot (6,000 Queries / month)",
                      "AI Creative Fatigue & Burnout Predictor",
                      "Interactive AI Verdict Logic & Deep Explanations",
                      "Smart Budget Reallocation & ROI Simulator",
                      "Multi-Campaign Comparative Matrix",
                      "True Net Margin & Multi-Store COGS Management",
                      "Real-Time AI Budget Bleed Protection & Alerts",
                      "Custom Agency-Branded PDF Report Customization & Printing",
                      "Unlimited CSV Data Exports",
                      "Team Collaboration (Up to 10 Team Members)",
                      "3-Year Data Archive Range",
                      "VIP Priority Support & Direct Assistance",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/15">
                          <Check className="h-3 w-3 text-purple-300" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    onClick={() => handleBuyNow(PRICE_IDS.scaleAnnual, "scale")}
                    className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-400 hover:to-indigo-500 cursor-pointer shadow-lg shadow-purple-500/30"
                  >
                    Get Annual Scale Plan
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <Lock className="h-3 w-3" />
                    Secure checkout powered by Paddle
                  </p>
                </div>
              </div>
            </>
          )}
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
            {
              q: "How does ScaleFlow calculate true net margin?",
              a: "We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign, not surface-level ROAS.",
            },
            {
              q: "Do I need to connect Facebook API or grant account access?",
              a: "No. ScaleFlow works directly with Facebook Ads CSV exports. No complex API integrations, pixel setups, or client account permissions required.",
            },
            {
              q: "How does Budget Bleed Protection work?",
              a: "Our AI automatically flags campaigns where your Cost Per Acquisition (CPA) exceeds your Break-even ROAS or Max Allowable Acquisition Cost (MAAC).",
            },
            {
              q: "Can I use ScaleFlow for multiple clients or ad accounts?",
              a: "Yes! You can upload and analyze exports across multiple Facebook ad accounts and client stores depending on your plan (up to 5 on Starter, 25 on Pro, and 50 on Scale).",
            },
            {
              q: "How does the 3-day free trial work and can I cancel anytime?",
              a: "You get full access to your chosen plan for 3 days. A credit card is required to start the trial, and you can cancel anytime from your account settings before the trial ends to avoid being charged.",
            },
            {
              q: "Is my uploaded Facebook Ads CSV data safe and private?",
              a: "Yes. Your CSV exports are strictly used to generate your profitability reports and AI verdicts. We never share, sell, or expose your campaign or store data to third parties.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/5 bg-slate-900/50 backdrop-blur-sm transition-colors hover:border-blue-500/20"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left cursor-pointer"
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

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-400">
            Have a specific question? Contact our priority support at{" "}
            <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">
              support@scaleflow.site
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
              Join media buyers and agencies who stopped guessing and started scaling with AI
              precision.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <Button
                size="lg"
                onClick={handleScrollToPricing}
                className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
              >
                Start 3-Day Free Trial
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <p className="text-xs text-slate-500">
                3-day free trial · Credit card required · Cancel anytime
              </p>
            </div>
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
                  Scale<span className="text-blue-400">flow</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                AI-powered Facebook Ads profitability analysis for performance marketers and
                agencies.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#features" className="text-sm text-slate-400 hover:text-blue-300">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-sm text-slate-400 hover:text-blue-300">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-sm text-slate-400 hover:text-blue-300">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="/terms" className="text-sm text-slate-400 hover:text-blue-300">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="text-sm text-slate-400 hover:text-blue-300">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/refund" className="text-sm text-slate-400 hover:text-blue-300">
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-sm text-slate-400 hover:text-blue-300">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} ScaleFlow. All rights reserved. Payments securely
              processed by Paddle.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
