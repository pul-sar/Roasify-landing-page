import { useState, useEffect } from "react";
import { 
  Sparkles, Check, ChevronDown, ArrowRight, ShieldAlert, 
  TrendingUp, Star, Lock 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { ResetPassword } from "@/components/ResetPassword";
import { Privacy } from "@/components/Privacy";
import { Terms } from "@/components/Terms";
import { Refund } from "@/components/Refund";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [openFaq, setOpenFaq] = useState<number | null>(3);
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    const handlePopState = () => setCurrentRoute(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentRoute(path);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  if (currentRoute === "/signin" || currentRoute === "/login") return <SignIn />;
  if (currentRoute === "/signup") return <SignUp />;
  if (currentRoute === "/reset-password") return <ResetPassword />;
  if (currentRoute === "/privacy") return <Privacy />;
  if (currentRoute === "/terms") return <Terms />;
  if (currentRoute === "/refund") return <Refund />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Background Glow Lighting Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-600/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 blur-[160px] pointer-events-none rounded-full" />

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between border-b border-slate-900/80 relative z-10">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo("/")}>
          <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 shadow-lg shadow-indigo-500/10">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="text-lg font-black tracking-tight text-white">ROASify</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            onClick={() => navigateTo("/signin")}
            className="text-slate-300 hover:text-white text-xs font-semibold"
          >
            Sign In
          </Button>
          <Button 
            onClick={() => navigateTo("/signup")}
            className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/20 px-4 py-2 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Start 7-Day Free Trial
          </Button>
        </div>
      </nav>

      {/* 1. Hero Section + Dashboard Table */}
      <section className="relative pt-20 pb-16 px-4 text-center max-w-5xl mx-auto z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold mb-6 shadow-inner shadow-indigo-500/20">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> AI-POWERED FACEBOOK ADS AUDIT & PROFIT INTELLIGENCE
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight mb-6">
          Clear Net Profit Verdicts For <br className="hidden sm:inline" /> Media Buyers & Agencies.
        </h1>
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Upload your Facebook Ads exports, let our AI Profit Engine factor in true COGS, and get instant financial verdicts: Scale, Optimize, or Kill.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
          <Button 
            onClick={() => navigateTo("/signup")}
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-sm px-8 py-4 rounded-xl shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-2"
          >
            Start 7-Day Free Trial <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-slate-500">7-day free trial · No credit card required · Cancel anytime</p>

        {/* Dashboard Mockup Table */}
        <div className="mt-12 bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-indigo-950/60 text-left relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> AI-Powered Audit Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl">
              <p className="text-[10px] uppercase font-bold text-slate-500">Net Profit</p>
              <p className="text-xl font-black text-emerald-400 mt-1">$48,915</p>
              <p className="text-[10px] text-slate-500 mt-0.5">+18.2% vs prev</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl">
              <p className="text-[10px] uppercase font-bold text-slate-500">Break-Even ROAS</p>
              <p className="text-xl font-black text-white mt-1">2.14x</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Target: 3.00x</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-xl">
              <p className="text-[10px] uppercase font-bold text-slate-500">AI Verdict</p>
              <div className="mt-1 inline-flex items-center gap-1 bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded text-xs font-bold">
                <Sparkles className="w-3 h-3" /> SCALE
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">Lookalike · Warm</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500 border-b border-slate-800 font-semibold uppercase text-[10px]">
                <tr>
                  <th className="pb-2">Campaign</th>
                  <th className="pb-2 text-right">Spend</th>
                  <th className="pb-2 text-right">Revenue</th>
                  <th className="pb-2 text-right">ROAS</th>
                  <th className="pb-2 text-right">AI Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                <tr>
                  <td className="py-3 font-medium text-white">Q4 Holiday Retargeting</td>
                  <td className="py-3 text-right">$4,280</td>
                  <td className="py-3 text-right">$21,300</td>
                  <td className="py-3 text-right font-bold text-emerald-400">4.98x</td>
                  <td className="py-3 text-right"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">SCALE</span></td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-white">Cart Abandonment v3</td>
                  <td className="py-3 text-right">$3,200</td>
                  <td className="py-3 text-right">$5,120</td>
                  <td className="py-3 text-right font-bold text-amber-400">1.60x</td>
                  <td className="py-3 text-right"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">OPTIMIZE</span></td>
                </tr>
                <tr>
                  <td className="py-3 font-medium text-white">Broad Audience Test</td>
                  <td className="py-3 text-right">$2,100</td>
                  <td className="py-3 text-right">$1,820</td>
                  <td className="py-3 text-right font-bold text-rose-400">0.86x</td>
                  <td className="py-3 text-right"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-950 text-rose-300 border border-rose-800">KILL</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 text-xs shadow-lg">
          <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" /> TRUSTED TO PROTECT AD SPEND & MAXIMIZE NET PROFIT ACROSS HIGH-SCALE AI AUDITS
        </div>
      </section>

      {/* 2. Stop Scaling Losses Section (3 Boxes) */}
      <section id="features" className="py-16 px-4 max-w-6xl mx-auto text-center border-t border-slate-900/80 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black mb-3">Stop Scaling Losses. Start Scaling Net Profit with AI.</h2>
        <p className="text-sm text-slate-400 mb-12">Discover what makes ROASify the ultimate weapon for profitable media buying.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-3 hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold">$</div>
            <h3 className="text-base font-bold text-white">True Net Margin</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Calculate your actual bottom-line profit by factoring in product COGS, shipping, and ad spend using intelligent algorithms.</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">🎯</div>
            <h3 className="text-base font-bold text-white">Break-even & MAAC Targets</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost without manual math.</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-3 hover:border-rose-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400 font-bold">🛡️</div>
            <h3 className="text-base font-bold text-white">AI Budget Bleed Protection</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Spot underperforming ad sets draining your margin before they waste your weekly budget with automated AI detection.</p>
          </div>
        </div>

        {/* 3. AI Creative Fatigue Analysis + AI Budget Bleed Protection */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 sm:p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI Creative Fatigue Analysis
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Ad #412 - Video A</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-950 text-rose-400 border border-rose-800">Fatigue</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] text-slate-400 border-t border-slate-900">
                  <div><span>CPA</span><p className="text-white font-bold mt-0.5">$24.80</p></div>
                  <div><span>True ROAS</span><p className="text-white font-bold mt-0.5">0.9x</p></div>
                  <div><span>Fatigue Score</span><p className="text-rose-400 font-bold mt-0.5">High</p></div>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Ad #418 - Static B</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-400 border border-amber-800">Optimize</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] text-slate-400 border-t border-slate-900">
                  <div><span>CPA</span><p className="text-white font-bold mt-0.5">$18.50</p></div>
                  <div><span>True ROAS</span><p className="text-white font-bold mt-0.5">2.4x</p></div>
                  <div><span>Fatigue Score</span><p className="text-amber-400 font-bold mt-0.5">Medium</p></div>
                </div>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Ad #421 - Video C</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">Healthy</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] text-slate-400 border-t border-slate-900">
                  <div><span>CPA</span><p className="text-white font-bold mt-0.5">$12.10</p></div>
                  <div><span>True ROAS</span><p className="text-white font-bold mt-0.5">4.2x</p></div>
                  <div><span>Fatigue Score</span><p className="text-emerald-400 font-bold mt-0.5">Low</p></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 sm:p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI Predictive Protection
              </span>
            </div>

            <h3 className="text-sm font-bold text-white mb-1">AI Budget Bleed Protection</h3>
            <p className="text-xs text-slate-400 mb-4">Detect ad spend draining your net profit before it scales with AI intelligence.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-rose-950/20 border border-rose-900/40 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-bold">
                  <ShieldAlert className="w-4 h-4" /> Campaign: Broad Prospecting
                </div>
                <p className="text-[11px] text-slate-300">Status: AI Budget Bleed Warning</p>
                <p className="text-xs font-bold text-rose-400">$ Loss: -$1,420 Net Profit (COGS Exceeded)</p>
              </div>

              <div className="bg-amber-950/20 border border-amber-900/40 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                  <TrendingUp className="w-4 h-4" /> Campaign: Retargeting v2
                </div>
                <p className="text-[11px] text-slate-300">Status: Margin Compression</p>
                <p className="text-xs font-bold text-amber-400">⚠️ Warning: CPA approaching Break-even ROAS</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-indigo-400" /> Instant AI detection of profit-draining campaigns</div>
              <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-indigo-400" /> True COGS & MAAC threshold tracking</div>
              <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-indigo-400" /> Stop burning ad spend on unviable creatives</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three Steps Section */}
      <section className="py-16 px-4 max-w-5xl mx-auto text-center border-t border-slate-900/80 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black mb-12">Three steps to complete financial clarity with AI.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <div className="text-indigo-400 font-black text-xl">01</div>
            <h3 className="text-base font-bold text-white">Upload Your Data</h3>
            <p className="text-xs text-slate-400">Import your Facebook Ads export CSV instantly.</p>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs space-y-2 mt-4">
              <div className="bg-indigo-600 text-white py-2 rounded text-center font-bold">Upload CSV</div>
              <div className="text-[10px] text-slate-400 flex items-center justify-between bg-slate-950 p-2 rounded"><span>📁 facebook_ads_export_oct.csv</span><Check className="w-3 h-3 text-emerald-400" /></div>
              <div className="text-[10px] text-slate-400 flex items-center justify-between bg-slate-950 p-2 rounded"><span>📁 campaign_data_q3.csv</span><Check className="w-3 h-3 text-emerald-400" /></div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-indigo-400 font-black text-xl">02</div>
            <h3 className="text-base font-bold text-white">AI Analysis</h3>
            <p className="text-xs text-slate-400">Our AI Profit Engine calculates true COGS, Net Margin, and campaign health.</p>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs space-y-2 mt-4 font-mono">
              <p className="text-indigo-400 font-bold text-[11px]">AI Net Margin Calculated</p>
              <div className="flex justify-between text-slate-400 text-[10px] border-b border-slate-800 pb-1"><span>Revenue</span><span>$21,300</span></div>
              <div className="flex justify-between text-slate-400 text-[10px] border-b border-slate-800 pb-1"><span>- COGS</span><span>$8,520</span></div>
              <div className="flex justify-between text-slate-400 text-[10px] border-b border-slate-800 pb-1"><span>- Ad Spend</span><span>$4,280</span></div>
              <div className="flex justify-between text-emerald-400 font-bold text-[11px] pt-1"><span>Net Profit</span><span>$8,500</span></div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-indigo-400 font-black text-xl">03</div>
            <h3 className="text-base font-bold text-white">Automated Verdicts</h3>
            <p className="text-xs text-slate-400">Get instant AI verdicts: SCALE, OPTIMIZE, or KILL.</p>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs space-y-2.5 mt-4">
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-[11px] text-slate-300">Q4 Retargeting</span>
                <span className="px-1.5 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded font-bold text-[9px]">SCALE</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-[11px] text-slate-300">Cart Abandonment</span>
                <span className="px-1.5 py-0.5 bg-amber-950 text-amber-400 border border-amber-800 rounded font-bold text-[9px]">OPTIMIZE</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-[11px] text-slate-300">Broad Audience</span>
                <span className="px-1.5 py-0.5 bg-rose-950 text-rose-400 border border-rose-800 rounded font-bold text-[9px]">KILL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI-Driven Financial Verdicts */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center border-t border-slate-900/80 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black mb-12">AI-Driven Financial Verdicts For Every Campaign.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-slate-900/40 border border-indigo-900/40 rounded-2xl p-6 space-y-4">
            <div className="text-indigo-400 font-bold text-sm">🚀 SCALE</div>
            <p className="text-xs text-slate-400">For campaigns that are profitable and exceed your financial target.</p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Net Margin &gt; 20%</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> True ROAS &gt; Break-even ROAS</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Positive Profit per Order</li>
            </ul>
          </div>

          <div className="bg-slate-900/40 border border-amber-900/40 rounded-2xl p-6 space-y-4">
            <div className="text-amber-400 font-bold text-sm">⚖️ OPTIMIZE</div>
            <p className="text-xs text-slate-400">For campaigns that show potential but operate on thin margins.</p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> Break-even Zone</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> High Volume / Thin Margins</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-400" /> COGS Efficiency Warning</li>
            </ul>
          </div>

          <div className="bg-slate-900/40 border border-rose-900/40 rounded-2xl p-6 space-y-4">
            <div className="text-rose-400 font-bold text-sm">❌ KILL</div>
            <p className="text-xs text-slate-400">For campaigns destroying net profit after accounting for COGS.</p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-rose-400" /> Negative Net Profit</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-rose-400" /> Ad Spend &gt; MAAC</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-rose-400" /> Unsustainable ROAS</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Loved by performance marketers worldwide (Testimonials) */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center border-t border-slate-900/80 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black mb-3">Loved by performance marketers worldwide.</h2>
        <p className="text-sm text-slate-400 mb-12">See how agencies and e-commerce founders are scaling Facebook Ads profitably with ROASify AI.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Marcus Vance */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <div className="flex text-amber-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
              <p className="text-xs text-slate-300 italic leading-relaxed">"Managing $1M+ ad spend across 12 clients was spreadsheet hell. ROASify's AI Net Margin dashboard gave our agency exact COGS clarity and automated verdicts to scale profitably."</p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-700 bg-slate-800 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Marcus Vance" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-white">Marcus Vance</p>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">✓ Verified User</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Lead Media Buyer at ScaleFlow Agency</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-500">Posted 5 days ago</span>
            </div>
          </div>

          {/* Jessica Miller */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <div className="flex text-amber-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
              <p className="text-xs text-slate-300 italic leading-relaxed">"The AI Budget Bleed Protection caught a fatigued creative on Facebook Ads and saved us $3,800 in wasted spend over a single weekend. Essential AI tool."</p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-700 bg-slate-800 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" alt="Jessica Miller" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-white">Jessica Miller</p>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">✓ Verified User</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Founder · Lumina Store</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-500">Posted 2 weeks ago</span>
            </div>
          </div>

          {/* David Sterling */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <div className="flex text-amber-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
              <p className="text-xs text-slate-300 italic leading-relaxed">"Finally, an AI-powered app that bypasses surface-level Meta ROAS and gives clear Scale/Kill verdicts based on true bottom-line profit. Setup took less than 2 minutes."</p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-700 bg-slate-800 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="David Sterling" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-white">David Sterling</p>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">✓ Verified User</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Growth Lead · Vanguard Media</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-500">Posted 1 month ago</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing Section */}
      <section id="pricing" className="py-16 px-4 max-w-4xl mx-auto text-center border-t border-slate-900/80 relative z-10">
        <h2 className="text-3xl font-black mb-4">One Plan. Unlimited Scale.</h2>
        <div className="flex items-center justify-center gap-3 mb-8 text-xs font-semibold">
          <span className={!isAnnual ? "text-white" : "text-slate-400"}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-10 h-6 bg-indigo-600 rounded-full p-1 transition-colors relative shadow-inner"
          >
            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isAnnual ? 'translate-x-4' : 'translate-x-0'}`} />
          </button>
          <span className={isAnnual ? "text-white" : "text-slate-400"}>Annual <span className="text-indigo-400 text-[10px]">Save 20%</span></span>
        </div>

        <div className="bg-slate-950/90 border border-indigo-500/40 rounded-3xl p-8 max-w-md mx-auto text-left shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white">ROASify Pro</h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-black text-white">${isAnnual ? '79' : '99'}</span>
              <span className="text-slate-400 text-xs">/ month</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">{isAnnual ? 'Billed annually' : 'Billed monthly'}</p>
          </div>

          <ul className="space-y-3 mb-8 text-xs text-slate-300">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Unlimited Facebook Ad Accounts & Client Stores</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Unlimited CSV Data Exports</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> True Net Margin & Product COGS Analysis</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> AI-Powered Automated Scale, Optimize, & Kill Verdicts</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Real-Time AI Budget Bleed Protection & Alerts</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Custom Break-even ROAS & MAAC Thresholds</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> AI Creative Fatigue Tracker</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Priority Email & Chat Support</li>
          </ul>

          <Button 
            onClick={() => navigateTo("/signup")}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-600/30"
          >
            Buy Now
          </Button>
          <p className="text-[10px] text-center text-slate-500 mt-3 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" /> Secure checkout powered by Lemon Squeezy
          </p>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="faq" className="py-16 px-4 max-w-3xl mx-auto border-t border-slate-900/80 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black text-center mb-10">Frequently asked questions</h2>

        <div className="space-y-3">
          {[
            { q: "How does ROASify calculate true net margin?", a: "We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign, not surface-level ROAS." },
            { q: "Do I need to connect Facebook API or grant account access?", a: "No direct API credentials are required. You simply copy and paste your CSV export from Facebook Ads Manager securely within your browser." },
            { q: "How does Budget Bleed Protection work?", a: "Our AI algorithm continuously scans your active campaigns for underperforming ad sets or negative net profit margins, alerting you before budget is wasted." },
            { q: "Can I use ROASify for multiple clients or ad accounts?", a: "Yes! You can upload and analyze exports from unlimited Facebook ad accounts and client stores under your single subscription." }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900/60 border border-slate-800/80 rounded-xl overflow-hidden shadow-md">
              <button 
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 text-left font-bold text-xs sm:text-sm flex justify-between items-center text-white hover:text-indigo-300 transition-colors"
              >
                {item.q}
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-400 leading-relaxed border-t border-slate-800/50 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500 mt-6">
          Have a specific question? Contact our priority support at <a href="mailto:support@roasify.com" className="text-indigo-400 underline">support@roasify.com</a>
        </p>
      </section>

      {/* 9. Final CTA Box */}
      <section className="py-16 px-4 max-w-4xl mx-auto text-center relative z-10">
        <div className="bg-gradient-to-b from-indigo-950/90 to-slate-900 border border-indigo-700/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-600/15 via-transparent to-transparent pointer-events-none"></div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Ready to see your true AI profitability?</h2>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">Join media buyers and agencies who stopped guessing and started scaling with AI precision.</p>
          <Button 
            onClick={() => navigateTo("/signup")}
            className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 mx-auto"
          >
            Start 7-Day Free Trial <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="text-[10px] text-slate-500 mt-4">7-day free trial · No credit card required · Cancel anytime</p>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="border-t border-slate-900/80 py-12 px-4 max-w-7xl mx-auto text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="font-black text-white text-sm">ROASify</span>
          </div>
          <p>AI-powered Facebook Ads profitability analysis for performance marketers and agencies.</p>
        </div>
        
        <div className="flex gap-12 text-left">
          <div>
            <p className="font-bold text-white mb-2">Product</p>
            <ul className="space-y-1.5">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><button onClick={() => navigateTo("/signup")} className="hover:text-white text-left">Support</button></li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-white mb-2">Legal</p>
            <ul className="space-y-1.5">
              <li><button onClick={() => navigateTo("/terms")} className="hover:text-white text-left">Terms of Service</button></li>
              <li><button onClick={() => navigateTo("/privacy")} className="hover:text-white text-left">Privacy Policy</button></li>
              <li><button onClick={() => navigateTo("/refund")} className="hover:text-white text-left">Refund Policy</button></li>
            </ul>
          </div>
        </div>
      </footer>
      <div className="text-center pb-8 text-[10px] text-slate-600 relative z-10">
        © 2026 ROASify. All rights reserved. Payments securely processed by Lemon Squeezy.
      </div>
    </div>
  );
}
