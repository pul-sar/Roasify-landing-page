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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AppSumoLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRedeemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Sift request l platform dyalk bach y-taktivia l-code w y-sjl l-user
      const response = await fetch("https://plateform.scaleflow.site/api/v1/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, licenseKey }),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "https://plateform.scaleflow.site/dashboard";
        }, 1500);
      } else {
        alert("Invalid license key or already activated.");
      }
    } catch (err) {
      console.error(err);
      // Fallback ila bghiti t-diih direct l redeem page
      window.location.href = "https://plateform.scaleflow.site/redeem";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500 selection:text-white relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-[30%] left-1/4 w-[700px] h-[500px] bg-indigo-600/10 blur-[180px] rounded-full pointer-events-none" />

      {/* APPSUMO TOP ANNOUNCEMENT BANNER */}
      <div className="relative z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-3 px-4 text-xs md:text-sm font-bold flex items-center justify-center gap-3 shadow-xl">
        <span>🎉 AppSumo Lifetime Partner – Unlock Your Permanent Access Now!</span>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-white text-blue-600 px-3.5 py-1 rounded-lg text-xs font-extrabold hover:bg-gray-100 transition-all cursor-pointer shadow"
        >
          Redeem Code &rarr;
        </button>
      </div>

      {/* APPSUMO NAVBAR */}
      <header className="relative z-40 border-b border-gray-800/60 bg-[#030712]/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              ScaleFlow <span className="text-blue-500">.</span>
            </span>
            <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded-full font-bold border border-blue-500/20 tracking-wide uppercase">AppSumo VIP</span>
          </div>
          <div>
            <button 
              onClick={() => setIsModalOpen(true)} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Activate Lifetime License
            </button>
          </div>
        </div>
      </header>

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
            <Button
              size="lg"
              onClick={() => setIsModalOpen(true)}
              className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer px-8 py-4 text-lg font-bold"
              style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
            >
              🚀 Activate Your AppSumo Code Now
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
            🔒 Official AppSumo Lifetime Partner Offer · One-time purchase · Lifetime access
          </motion.p>
        </div>

        {/* REAL PRODUCT PREVIEW WITH TABLE */}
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
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Net Profit</div>
                <div className="mt-2 text-3xl font-extrabold text-white tracking-tight">$48,915</div>
                <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  ↑ +18.2% vs prev
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Break-even ROAS</div>
                <div className="mt-2 text-3xl font-extrabold text-blue-400 tracking-tight">2.14x</div>
                <div className="mt-1.5 text-xs text-slate-400 font-medium">Target: 3.00x</div>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">AI Verdict</div>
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
      </section>

      {/* APPSUMO 3 TIERS PRICING SECTION */}
      <section id="pricing" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">
            Exclusive AppSumo Deal
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl mt-4">
            Flexible Plans. Unlimited Scale.
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Choose the plan that fits your scale. One-time purchase, lifetime access.
          </p>
        </div>

        {/* 3 TIERS GRID */}
        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 max-w-7xl lg:grid-cols-3 items-stretch">
          
          {/* 1. TIER 1 */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-slate-700">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 1 License
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Starter License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Perfect for solo media buyers & small stores.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Up to 2 Active Ad Accounts / Client Stores",
                  "1 to 2 Daily Analytics Updates",
                  "Automated Break-even ROAS & Net Margin Calculator",
                  "Core AI Scale, Optimize & Kill Verdicts",
                  "30-Day Rolling Data History",
                  "Standard Email Support",
                  "Lifetime Access & Updates",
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
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 cursor-pointer"
              >
                Redeem Tier 1 Code
              </Button>
            </div>
          </div>

          {/* 2. TIER 2 */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-blue-500/30">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 2 License
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Pro License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Full access for growing brands & media buyers.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Full access to ScaleFlow Engine",
                  "Up to 10 Active Facebook Ad Accounts",
                  "AI Creative Fatigue & Burnout Predictor",
                  "Interactive AI Verdict Logic & Deep Explanations",
                  "Smart Budget Reallocation & ROI Simulator",
                  "Multi-Campaign Comparative Matrix",
                  "True Net Margin & Product COGS Analysis",
                  "Real-Time AI Budget Bleed Protection & Alerts",
                  "Unlimited CSV Data Exports",
                  "Priority Email Support",
                  "Lifetime Access & Updates",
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
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 cursor-pointer"
              >
                Redeem Tier 2 Code
              </Button>
            </div>
          </div>

          {/* 3. TIER 3 */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-blue-500 shadow-blue-500/20 bg-slate-900 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 lg:scale-105">
            <div className="absolute top-0 right-0">
              <span className="inline-flex items-center gap-1 rounded-bl-xl bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                <Sparkles className="h-3.5 w-3.5" /> BEST VALUE
              </span>
            </div>

            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 3 License
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Scale License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Maximum account limits & VIP lifetime power.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Everything included in Pro Tier",
                  "Up to 25 Active Facebook Ad Accounts",
                  "Executive PDF Report Customization",
                  "Advanced Multi-Store COGS Management",
                  "VIP Priority Support & Direct Access",
                  "Lifetime Access & All Future Updates",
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
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
              >
                Redeem Tier 3 Code
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <Testimonials />

      {/* FAQ SECTION */}
      <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-12 space-y-4">
          {[
            { q: "How do I activate my AppSumo code?", a: "Click any 'Redeem' button above, sign in or create your account, and enter your AppSumo license key on the platform redemption page." },
            { q: "How does ScaleFlow calculate true net margin?", a: "We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign, not surface-level ROAS." },
            { q: "Do I need to connect Facebook API or grant account access?", a: "No. ScaleFlow works directly with Facebook Ads CSV exports. No complex API integrations, pixel setups, or client account permissions required." },
            { q: "What is the AppSumo refund policy?", a: "You are fully covered by AppSumo's 60-day money-back guarantee. If you're not completely satisfied, you can request a refund directly through AppSumo within 60 days." },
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
                <ChevronDown className={`h-5 w-5 shrink-0 text-blue-400 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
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
                AI-powered Facebook Ads profitability analysis for performance marketers and agencies.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="#features" className="text-sm text-slate-400 hover:text-blue-300">Features</a></li>
                <li><a href="#pricing" className="text-sm text-slate-400 hover:text-blue-300">Pricing Tiers</a></li>
                <li><a href="#faq" className="text-sm text-slate-400 hover:text-blue-300">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">AppSumo Legal</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/appsumo/terms" className="text-sm text-slate-400 hover:text-blue-300">Terms of Service</a></li>
                <li><a href="/appsumo/privacy" className="text-sm text-slate-400 hover:text-blue-300">Privacy Policy</a></li>
                <li><a href="/appsumo/refund" className="text-sm text-slate-400 hover:text-blue-300">Refund Policy (60 Days)</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} ScaleFlow. All rights reserved. Official AppSumo Lifetime Partner Offer.
            </p>
          </div>
        </div>
      </footer>

      {/* REDEMPTION MODAL POPUP */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold cursor-pointer"
            >
              &times;
            </button>

            <h3 className="text-2xl font-black text-white mb-2">Activate Your AppSumo Code</h3>
            <p className="text-gray-400 text-sm mb-6">Enter your email and your AppSumo license key to unlock lifetime access instantly.</p>

            {success ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-center font-bold">
                🎉 License activated successfully! Redirecting to your dashboard...
              </div>
            ) : (
              <form onSubmit={handleRedeemSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Your Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="media.buyer@store.com"
                    className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">AppSumo License Key</label>
                  <input 
                    type="text" 
                    required
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                    placeholder="AS-XXXX-YYYY-ZZZZ"
                    className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4"
                >
                  {loading ? "Verifying & Activating..." : "Verify & Activate License"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
