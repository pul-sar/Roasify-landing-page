import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@supabase/supabase-js";
import {
  Sparkles,
  ArrowRight,
  FileText,
  TrendingUp,
  Check,
  Upload,
  ShieldAlert,
  DollarSign,
  Target,
  ChevronDown,
  BadgeCheck,
  AlertTriangle,
  Activity,
  Image as ImageIcon,
  AlertCircle,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Testimonials } from "@/components/Testimonials";

// Config Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://YOUR_SUPABASE_URL.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "YOUR_SUPABASE_ANON_KEY";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AppSumoLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // Modal dyal Login
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false); // Modal dyal Forgot Password
  
  // New Password Modal States
  const [isNewPasswordModalOpen, setIsNewPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordLoading, setNewPasswordLoading] = useState(false);
  const [newPasswordMsg, setNewPasswordMsg] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginErrorMsg, setLoginErrorMsg] = useState("");

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMsg, setForgotMsg] = useState("");
  const [forgotErrorMsg, setForgotErrorMsg] = useState("");

  // Check URL hash for password recovery token on load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes("type=recovery")) {
      setIsNewPasswordModalOpen(true);
    }
  }, []);

  // دالة التنقل الفوري المحدثة لتفادي أخطاء Vercel والصفحة البيضاء
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.history.pushState({}, "", path);
    window.dispatchEvent(new Event("popstate"));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRedeemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const cleanKey = licenseKey.trim().toUpperCase();

      // 1. التحقق من الكود في جدول appsumo_codes وجلب الـ Tier الحقيقي
      const { data: codeData, error: codeErr } = await supabase
        .from("appsumo_codes")
        .select("tier, is_used")
        .eq("code", cleanKey)
        .single();

      if (codeErr || !codeData) {
        throw new Error("Invalid license key. Please check your AppSumo code.");
      }
      if (codeData.is_used) {
        throw new Error("This license key has already been activated.");
      }

      const planTier = codeData.tier; // سيجلب مثلاً tier_1 أو tier_2 أو tier_3

      // 2. إنشاء حساب جديد في Supabase Auth
      const { data: authData, error: authErr } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authErr) throw authErr;
      const userId = authData.user?.id;
      if (!userId) throw new Error("Could not create user account.");

      // 3. تحديث حالة الكود في appsumo_codes لكي يصبح مستعملاً (is_used = true)
      const { error: updateCodeErr } = await supabase
        .from("appsumo_codes")
        .update({ is_used: true })
        .eq("code", cleanKey);

      if (updateCodeErr) throw updateCodeErr;

      // 4. التسجيل في الجدول الجديد appsumo_profiles (الذي قمت بإنشائه)
      const { error: appsumoProfileErr } = await supabase
        .from("appsumo_profiles")
        .upsert({
          user_id: userId,
          email: email,
          license_key: cleanKey,
          plan_tier: planTier,
          status: "active",
          redemption_date: new Date().toISOString(),
        });

      if (appsumoProfileErr) throw appsumoProfileErr;

      // 5. التحديث الاحتياطي في profiles العادي (لضمان توافق النظام الأساسي)
      const { error: profileErr } = await supabase
        .from("profiles")
        .upsert({
          id: userId,
          email: email,
          appsumo_tier: planTier,
          updated_at: new Date().toISOString(),
        });

      if (profileErr) throw profileErr;

      // 6. النجاح والتوجه إلى Dashboard المنصة
      setSuccess(true);
      setTimeout(() => {
        window.location.href = "https://platform.scaleflow.site/";
      }, 1500);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Activation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Function dyal Login 3adia
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginErrorMsg("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) throw error;

      if (data.session) {
        window.location.href = "https://platform.scaleflow.site/";
      }
    } catch (err: any) {
      console.error(err);
      setLoginErrorMsg(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Function dyal Google Sign-In (OAuth)
  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: "https://platform.scaleflow.site/",
        },
      });
      if (error) throw error;
    } catch (err: any) {
      console.error(err);
      setLoginErrorMsg(err.message || "Google sign-in failed.");
    }
  };

  // Function dyal Forgot Password / Reset
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotMsg("");
    setForgotErrorMsg("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
        redirectTo: "https://scaleflow.site/appsumo",
      });

      if (error) throw error;

      setForgotMsg("Password reset link sent! Check your email inbox.");
    } catch (err: any) {
      console.error(err);
      setForgotErrorMsg(err.message || "Failed to send reset link. Try again.");
    } finally {
      setForgotLoading(false);
    }
  };

  // Function dyal Update / Set New Password
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewPasswordLoading(true);
    setNewPasswordError("");
    setNewPasswordMsg("");

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      setNewPasswordMsg("Password updated successfully! Redirecting...");
      setTimeout(() => {
        setIsNewPasswordModalOpen(false);
        window.location.href = "https://scaleflow.site/appsumo";
      }, 2000);
    } catch (err: any) {
      console.error(err);
      setNewPasswordError(err.message || "Failed to update password.");
    } finally {
      setNewPasswordLoading(false);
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
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsLoginModalOpen(true)} 
              className="text-slate-300 hover:text-white text-xs font-semibold px-3 py-2 cursor-pointer transition-colors"
            >
              Sign In
            </button>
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

        {/* PRODUCT PREVIEW */}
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

      {/* FEATURES */}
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

        {/* AI Creative Fatigue Analysis Section */}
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

        {/* AI Budget Bleed Protection Section */}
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
                      onClick={() => setIsModalOpen(true)}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                    >
                      Upload CSV
                    </Button>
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

      {/* VERDICTS SECTION */}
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
              points: ["Negative Net Profit", "Ad Spend > MAAC (Max Acquisition Cost)", "Unsustainable ROAS"],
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

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* PRICING TIERS */}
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

        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 max-w-7xl lg:grid-cols-3 items-stretch">
          
          {/* TIER 1 ($59) */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-slate-700">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 1 License ($59)
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Starter License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Designed for solo media buyers, freelancers, and small stores.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "1 User Seat",
                  "Up to 5 Active Ad Accounts",
                  "30-Day Rolling Data History",
                  "High-Speed CSV Engine: Get immediate AI insights directly from your ad exports",
                  "Budget Bleed Protection: Automated alerts to stop ad spend waste before it scales",
                  "Automated Break-even ROAS & Net Margin Calculator",
                  "Core AI Verdicts (Scale, Optimize, Kill)",
                  "Standard Email Support & Lifetime Access",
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

          {/* TIER 2 ($129) - BEST SELLER */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-blue-500/30">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 2 License ($129)
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Pro License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Designed for growing e-commerce brands and media buyers.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Everything included in Starter Plan",
                  "1 User Seat",
                  "Up to 25 Active Ad Accounts",
                  "1-Year Rolling Data History",
                  "Full access to the ScaleFlow analysis engine",
                  "AI Creative Fatigue Predictor: Detect ad fatigue directly from your CSV exports",
                  "White-Label PDF Reports (Custom client-ready reports with agency branding)",
                  "Interactive AI Verdict Logic & explanations",
                  "Smart Budget Reallocation & ROI Simulator",
                  "Multi-Campaign Comparative Matrix",
                  "True Net Margin & Product COGS Analysis",
                  "Unlimited CSV Data Exports & Priority Email Support",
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

          {/* TIER 3 ($279) - SCALE / BEST VALUE */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-blue-500 shadow-blue-500/20 bg-slate-900 p-8 shadow-2xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 lg:scale-105">
            <div className="absolute top-0 right-0">
              <span className="inline-flex items-center gap-1 rounded-bl-xl bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                <Sparkles className="h-3.5 w-3.5" /> BEST VALUE
              </span>
            </div>

            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 3 License ($279)
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Scale License</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">Designed for elite agencies and power users scaling multiple brands with ultimate precision.</p>
              
              <ul className="mt-8 space-y-4">
                {[
                  "Everything included in Pro Plan",
                  "Up to 50 Active Ad Accounts",
                  "3-Year Rolling Data History",
                  "Full Team Access & Collaboration",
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

      {/* FAQ SECTION */}
      <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-12 space-y-4">
          {[
            { q: "How do I activate my AppSumo code?", a: "Click any 'Redeem' button above, enter your email, password, and your AppSumo license key on the activation modal." },
            { q: "How does ScaleFlow calculate true net margin?", a: "We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign, not surface-level ROAS." },
            { q: "Do I need to connect Facebook API or grant account access?", a: "No. ScaleFlow works directly with Facebook Ads CSV exports. No complex API integrations, pixel setups, or client account permissions required." },
            { q: "What is the AppSumo refund policy?", a: "You are fully covered by AppSumo's 60-day money-back guarantee. If you're not completely satisfied, you can request a refund directly through AppSumo within 60 days." },
            { q: "How can I contact support?", a: "For any assistance or questions regarding your AppSumo lifetime deal, reach out directly to our support team at support@scaleflow.site." },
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

      {/* FOOTER - Updated with handleNavigation and Support Email */}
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
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-300">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>Support Email: <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></span>
              </div>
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
                <li>
                  <a 
                    href="/appsumo/terms" 
                    onClick={(e) => handleNavigation(e, "/appsumo/terms")} 
                    className="text-sm text-slate-400 hover:text-blue-300"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a 
                    href="/appsumo/privacy" 
                    onClick={(e) => handleNavigation(e, "/appsumo/privacy")} 
                    className="text-sm text-slate-400 hover:text-blue-300"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a 
                    href="/appsumo/refund" 
                    onClick={(e) => handleNavigation(e, "/appsumo/refund")} 
                    className="text-sm text-slate-400 hover:text-blue-300"
                  >
                    Refund Policy (60 Days)
                  </a>
                </li>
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
            <p className="text-gray-400 text-sm mb-6">Enter your email, password, and your AppSumo license key to unlock lifetime access instantly.</p>

            {success ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-center font-bold">
                🎉 License activated successfully! Redirecting to your dashboard...
              </div>
            ) : (
              <form onSubmit={handleRedeemSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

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
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Password</label>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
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
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4 disabled:opacity-50"
                >
                  {loading ? "Verifying & Activating..." : "Verify & Activate License"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* LOGIN MODAL POPUP (SIGN IN) */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold cursor-pointer"
            >
              &times;
            </button>

            <h3 className="text-2xl font-black text-white mb-2">Sign In to ScaleFlow</h3>
            <p className="text-gray-400 text-sm mb-6">Enter your account credentials to access your dashboard.</p>

            {/* Google Sign-In Button */}
            <button 
              type="button" 
              onClick={handleGoogleLogin}
              className="w-full py-3 px-4 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer mb-5 shadow-sm text-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.19v3.15C3.18 21.38 7.27 24 12 24z"/>
                <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.39-1.5-.39-2.24s.14-1.52.39-2.24V6.6H1.19C.43 8.13 0 9.87 0 11.7c0 1.83.43 3.57 1.19 5.1l4.08-2.56z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.27 0 3.18 2.62 1.19 6.6l4.08 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              Continue with Google
            </button>

            <div className="relative flex py-2 items-center mb-4">
              <div className="flex-grow border-t border-gray-800"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-xs uppercase tracking-wider">Or email</span>
              <div className="flex-grow border-t border-gray-800"></div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginErrorMsg && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-semibold">
                  {loginErrorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="media.buyer@store.com"
                  className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Password</label>
                  <button 
                    type="button" 
                    onClick={() => { setIsLoginModalOpen(false); setIsForgotModalOpen(true); }}
                    className="text-xs text-blue-400 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input 
                  type="password" 
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4 disabled:opacity-50"
              >
                {loginLoading ? "Signing In..." : "Sign In to Dashboard"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FORGOT PASSWORD MODAL */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setIsForgotModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold cursor-pointer"
            >
              &times;
            </button>

            <h3 className="text-2xl font-black text-white mb-2">Reset Password</h3>
            <p className="text-gray-400 text-sm mb-6">Enter your email address and we will send you a link to reset your password.</p>

            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {forgotMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs font-semibold">
                  {forgotMsg}
                </div>
              )}
              {forgotErrorMsg && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-semibold">
                  {forgotErrorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="media.buyer@store.com"
                  className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={forgotLoading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4 disabled:opacity-50"
              >
                {forgotLoading ? "Sending Link..." : "Send Password Reset Link"}
              </button>

              <div className="text-center mt-3">
                <button 
                  type="button" 
                  onClick={() => { setIsForgotModalOpen(false); setIsLoginModalOpen(true); }}
                  className="text-xs text-gray-400 hover:text-white cursor-pointer"
                >
                  &larr; Back to Sign In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW PASSWORD MODAL (Mli l-user ki-cliki 3la l-link d reset f email) */}
      {isNewPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-2">Set New Password</h3>
            <p className="text-gray-400 text-sm mb-6">Enter your new secure password below.</p>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {newPasswordMsg && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs font-semibold">
                  {newPasswordMsg}
                </div>
              )}
              {newPasswordError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-semibold">
                  {newPasswordError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">New Password</label>
                <input 
                  type="password" 
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={newPasswordLoading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4 disabled:opacity-50"
              >
                {newPasswordLoading ? "Updating Password..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
