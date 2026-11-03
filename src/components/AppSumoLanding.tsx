import React from 'react';
import { Button } from './ui/button';

export default function AppSumoLanding() {
  const handleRedeemClick = () => {
    window.location.href = 'https://plateform.scaleflow.site/redeem';
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500 selection:text-white relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-[30%] left-1/4 w-[700px] h-[500px] bg-indigo-600/10 blur-[180px] rounded-full pointer-events-none" />

      {/* 1. AppSumo Top Announcement Banner */}
      <div className="relative z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-3 px-4 text-xs md:text-sm font-bold flex items-center justify-center gap-3 shadow-xl">
        <span>🎉 AppSumo Lifetime Partner – Unlock Your Permanent Access Now!</span>
        <button 
          onClick={handleRedeemClick} 
          className="bg-white text-blue-600 px-3.5 py-1 rounded-lg text-xs font-extrabold hover:bg-gray-100 transition-all cursor-pointer shadow"
        >
          Redeem Code &rarr;
        </button>
      </div>

      {/* 2. Enterprise Navbar */}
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
              onClick={handleRedeemClick} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Activate Lifetime License
            </button>
          </div>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="relative z-10 pt-24 pb-16 px-4 text-center max-w-5xl mx-auto">
        <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wider mb-6 inline-block">
          ✨ AI-Powered Facebook Ads Profit Intelligence
        </span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1]">
          Stop Scaling Losses. Start Scaling Net Profit with AI.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-3xl mx-auto font-normal leading-relaxed">
          Upload your Facebook Ads exports, factor in true COGS, and get instant financial verdicts: Scale, Optimize, or Kill.
        </p>
        <div className="mt-8 flex justify-center">
          <Button 
            onClick={handleRedeemClick} 
            className="px-8 py-4 text-lg font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-2xl shadow-blue-600/40 transition-all cursor-pointer"
          >
            🚀 Activate Your AppSumo Code Now
          </Button>
        </div>
      </section>

      {/* 4. Interactive Table Dashboard Preview (Exact match to screenshot) */}
      <section className="relative z-10 py-12 px-4 max-w-6xl mx-auto">
        <div className="bg-[#0B0F19]/90 border border-gray-800/80 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl">
          
          {/* Top Window Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-800/80">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
            </div>
            <span className="text-xs text-gray-400 font-mono flex items-center gap-1">✨ AI-Powered Audit Active</span>
          </div>

          {/* Metric Cards inside Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            <div className="bg-[#030712] p-5 rounded-2xl border border-gray-800/80">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">NET PROFIT</span>
              <div className="text-3xl font-black text-white mt-2">$48,915</div>
              <span className="text-xs text-emerald-400 mt-1 block font-semibold">↑ +18.2% vs prev</span>
            </div>
            <div className="bg-[#030712] p-5 rounded-2xl border border-gray-800/80">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">BREAK-EVEN ROAS</span>
              <div className="text-3xl font-black text-white mt-2">2.14x</div>
              <span className="text-xs text-gray-400 mt-1 block">Target: 3.00x</span>
            </div>
            <div className="bg-[#030712] p-5 rounded-2xl border border-gray-800/80 flex flex-col justify-between">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">AI VERDICT</span>
              <div className="mt-2 flex items-center justify-between">
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">↗ SCALE</span>
              </div>
              <span className="text-[11px] text-gray-400 mt-1 block">Lookalike · Warm</span>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 text-xs font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">CAMPAIGN</th>
                  <th className="py-3 px-4">SPEND</th>
                  <th className="py-3 px-4">REVENUE</th>
                  <th className="py-3 px-4">ROAS</th>
                  <th className="py-3 px-4 text-right">AI VERDICT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60 text-gray-300 font-medium text-xs md:text-sm">
                <tr className="hover:bg-gray-900/50 transition-colors">
                  <td className="py-4 px-4 flex items-center gap-2 text-white font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Q4 Holiday Retargeting
                  </td>
                  <td className="py-4 px-4 text-gray-400">$4,280</td>
                  <td className="py-4 px-4 text-gray-300">$21,300</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">4.98x</td>
                  <td className="py-4 px-4 text-right">
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded">SCALE</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-900/50 transition-colors">
                  <td className="py-4 px-4 flex items-center gap-2 text-white font-semibold">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span> Cart Abandonment v3
                  </td>
                  <td className="py-4 px-4 text-gray-400">$3,200</td>
                  <td className="py-4 px-4 text-gray-300">$5,120</td>
                  <td className="py-4 px-4 text-amber-400 font-bold">1.60x</td>
                  <td className="py-4 px-4 text-right">
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-1 rounded">OPTIMIZE</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-900/50 transition-colors">
                  <td className="py-4 px-4 flex items-center gap-2 text-white font-semibold">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span> Broad Audience Test
                  </td>
                  <td className="py-4 px-4 text-gray-400">$2,100</td>
                  <td className="py-4 px-4 text-gray-300">$1,820</td>
                  <td className="py-4 px-4 text-rose-400 font-bold">0.86x</td>
                  <td className="py-4 px-4 text-right">
                    <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold px-2.5 py-1 rounded">KILL</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-800 text-center text-xs text-gray-500 font-medium">
            🛡️ TRUSTED TO PROTECT AD SPEND & MAXIMIZE NET PROFIT ACROSS HIGH-SCALE AI AUDITS
          </div>
        </div>
      </section>

      {/* 5. Core Features Overview */}
      <section className="relative z-10 py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">💰</div>
            <h3 className="text-xl font-bold text-white">True Net Margin</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Calculate your actual bottom-line profit by factoring in product COGS, shipping, and ad spend using intelligent algorithms.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">🎯</div>
            <h3 className="text-xl font-bold text-white">Break-even & MAAC Targets</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost without manual math.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">🛡️</div>
            <h3 className="text-xl font-bold text-white">AI Budget Bleed Protection</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Spot underperforming ad sets draining your margin before they waste your weekly budget with automated AI detection.</p>
          </div>
        </div>
      </section>

      {/* 6. Three Steps to Complete Financial Clarity */}
      <section className="relative z-10 py-20 px-4 max-w-6xl mx-auto text-center border-t border-gray-800/40">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-16">Three steps to complete financial clarity with AI.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800 shadow-xl">
            <span className="text-blue-500 text-3xl font-black">01</span>
            <h3 className="text-xl font-bold text-white mt-4">Upload Your Data</h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">Import your Facebook Ads export CSV securely in seconds.</p>
            <div className="mt-6 bg-[#030712] p-4 rounded-xl border border-gray-800 text-xs text-gray-400">
              📁 facebook_ads_export_oct.csv ✓
            </div>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800 shadow-xl">
            <span className="text-blue-500 text-3xl font-black">02</span>
            <h3 className="text-xl font-bold text-white mt-4">AI Analysis</h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">Our AI Profit Engine calculates true COGS, Net Margin, and campaign health.</p>
            <div className="mt-6 bg-[#030712] p-4 rounded-xl border border-gray-800 text-xs text-gray-400 flex justify-between">
              <span>Net Profit:</span><span className="text-emerald-400 font-bold">$21,300</span>
            </div>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800 shadow-xl">
            <span className="text-blue-500 text-3xl font-black">03</span>
            <h3 className="text-xl font-bold text-white mt-4">Automated Verdicts</h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">Get instant AI verdicts: SCALE, OPTIMIZE, or KILL.</p>
            <div className="mt-6 space-y-2">
              <div className="bg-[#030712] p-2 rounded border border-gray-800 text-xs flex justify-between"><span>Q4 Retargeting</span><span className="text-blue-400 font-bold">SCALE</span></div>
              <div className="bg-[#030712] p-2 rounded border border-gray-800 text-xs flex justify-between"><span>Broad Audience</span><span className="text-rose-400 font-bold">KILL</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AI-Driven Financial Verdicts */}
      <section className="relative z-10 py-20 px-4 max-w-6xl mx-auto text-center border-t border-gray-800/40">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-16">AI-Driven Financial Verdicts For Every Campaign.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-emerald-500/30 shadow-xl">
            <span className="text-emerald-400 text-xs font-black uppercase tracking-wider bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">SCALE</span>
            <h3 className="text-2xl font-bold text-white mt-4">Profitable Campaigns</h3>
            <p className="text-gray-400 text-sm mt-2">For campaigns that are profitable and exceed your financial target.</p>
            <ul className="mt-6 space-y-2 text-xs text-gray-300">
              <li>✓ Net Margin &gt; 20%</li>
              <li>✓ True ROAS &gt; Break-even ROAS</li>
              <li>✓ Positive Profit per Order</li>
            </ul>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-amber-500/30 shadow-xl">
            <span className="text-amber-400 text-xs font-black uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-md border border-amber-500/20">OPTIMIZE</span>
            <h3 className="text-2xl font-bold text-white mt-4">Thin Margins</h3>
            <p className="text-gray-400 text-sm mt-2">For campaigns that show potential but operate on thin margins.</p>
            <ul className="mt-6 space-y-2 text-xs text-gray-300">
              <li>✓ Break-even Zone</li>
              <li>✓ High Volume / Thin Margins</li>
              <li>✓ COGS Efficiency Warning</li>
            </ul>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-rose-500/30 shadow-xl">
            <span className="text-rose-400 text-xs font-black uppercase tracking-wider bg-rose-500/10 px-3 py-1 rounded-md border border-rose-500/20">KILL</span>
            <h3 className="text-2xl font-bold text-white mt-4">Loss-Making Ads</h3>
            <p className="text-gray-400 text-sm mt-2">For campaigns destroying net profit after accounting for COGS.</p>
            <ul className="mt-6 space-y-2 text-xs text-gray-300">
              <li>✓ Negative Net Profit</li>
              <li>✓ Ad Spend &gt; MAAC (Max Acquisition Cost)</li>
              <li>✓ Unsustainable ROAS</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. AppSumo Lifetime Pricing Tiers Section */}
      <section className="relative z-10 py-24 px-4 max-w-7xl mx-auto text-center border-t border-gray-800/40">
        <div className="mb-20">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">
            Flexible Plans. Unlimited Scale.
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 text-white">
            Choose your tier & scale forever.
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            One-time purchase. Select the plan that fits your ad accounts and activate it instantly using your code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          {/* Tier 1 */}
          <div className="bg-[#0B0F19] border border-gray-800/80 rounded-3xl p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="bg-blue-600/10 text-blue-400 border border-blue-500/20 text-xs font-extrabold uppercase px-3.5 py-1.5 rounded-full">
                Tier 1
              </span>
              <div className="mt-6">
                <span className="text-3xl font-black text-white">Single License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Perfect for solo media buyers & small stores.</p>
              
              <ul className="mt-8 space-y-4 text-sm text-gray-300">
                <li className="flex items-center gap-3">✓ Up to 2 Ad Accounts</li>
                <li className="flex items-center gap-3">✓ True Net Margin Calculator</li>
                <li className="flex items-center gap-3">✓ AI Scale & Kill Verdicts</li>
                <li className="flex items-center gap-3">✓ Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-10">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3.5 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer shadow-lg"
              >
                Redeem Tier 1
              </Button>
            </div>
          </div>

          {/* Tier 2 (Highlighted) */}
          <div className="bg-[#0B0F19] border-2 border-blue-500 rounded-3xl p-8 flex flex-col justify-between shadow-2xl shadow-blue-500/10 relative transform md:-translate-y-3">
            <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs uppercase font-black px-4 py-1 rounded-full shadow-md tracking-wider">
              Most Popular
            </div>
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-extrabold uppercase px-3.5 py-1.5 rounded-full">
                Tier 2
              </span>
              <div className="mt-6">
                <span className="text-3xl font-black text-white">Double License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Ideal for growing media buyers & scaling brands.</p>
              
              <ul className="mt-8 space-y-4 text-sm text-gray-300">
                <li className="flex items-center gap-3">✓ Up to 6 Ad Accounts</li>
                <li className="flex items-center gap-3">✓ Advanced AI Budget Protection</li>
                <li className="flex items-center gap-3">✓ Priority Support & Features</li>
                <li className="flex items-center gap-3">✓ Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-10">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3.5 font-extrabold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer shadow-xl shadow-blue-600/40"
              >
                Redeem Tier 2
              </Button>
            </div>
          </div>

          {/* Tier 3 */}
          <div className="bg-[#0B0F19] border border-gray-800/80 rounded-3xl p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="bg-blue-600/10 text-blue-400 border border-blue-500/20 text-xs font-extrabold uppercase px-3.5 py-1.5 rounded-full">
                Tier 3
              </span>
              <div className="mt-6">
                <span className="text-3xl font-black text-white">Agency License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Built for agencies managing multiple client stores.</p>
              
              <ul className="mt-8 space-y-4 text-sm text-gray-300">
                <li className="flex items-center gap-3">✓ Unlimited Ad Accounts</li>
                <li className="flex items-center gap-3">✓ Team Member Access</li>
                <li className="flex items-center gap-3">✓ Executive PDF Reports</li>
                <li className="flex items-center gap-3">✓ VIP Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-10">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3.5 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer shadow-lg"
              >
                Redeem Tier 3
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section className="relative z-10 py-24 px-4 max-w-7xl mx-auto border-t border-gray-800/40 text-center">
        <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20">Social Proof</span>
        <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-14">Loved by performance marketers worldwide.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800/80 shadow-2xl">
            <div className="text-amber-400 mb-4">★★★★★</div>
            <p className="text-sm text-gray-300 leading-relaxed">"Managing $1M+ ad spend across 12 clients was spreadsheet hell. ScaleFlow's Net Margin dashboard gave us exact COGS clarity."</p>
            <span className="block mt-6 text-xs font-extrabold text-white uppercase tracking-wider">— Marcus Vance, Lead Media Buyer</span>
          </div>
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800/80 shadow-2xl">
            <div className="text-amber-400 mb-4">★★★★★</div>
            <p className="text-sm text-gray-300 leading-relaxed">"The AI Budget Bleed Protection caught a fatigued creative on Facebook Ads and saved us $3,800 in wasted spend over a single weekend."</p>
            <span className="block mt-6 text-xs font-extrabold text-white uppercase tracking-wider">— Jessica Miller, Founder Lumina</span>
          </div>
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800/80 shadow-2xl">
            <div className="text-amber-400 mb-4">★★★★★</div>
            <p className="text-sm text-gray-300 leading-relaxed">"Finally, an AI-powered app that bypasses surface-level Meta ROAS and gives clear Scale/Kill verdicts. Setup took less than 2 minutes."</p>
            <span className="block mt-6 text-xs font-extrabold text-white uppercase tracking-wider">— David Sterling, Growth Lead</span>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="relative z-10 py-24 px-4 max-w-4xl mx-auto border-t border-gray-800/40">
        <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-12">Frequently asked questions</h2>
        <div className="space-y-4">
          <div className="bg-[#0B0F19] p-6 rounded-2xl border border-gray-800/80">
            <h4 className="font-bold text-white text-base">How do I activate my AppSumo code?</h4>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">Click any "Redeem Tier" button above, sign in or create your account, and enter your AppSumo license key on the platform redemption page.</p>
          </div>
          <div className="bg-[#0B0F19] p-6 rounded-2xl border border-gray-800/80">
            <h4 className="font-bold text-white text-base">How does ScaleFlow calculate true net margin?</h4>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign.</p>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="relative z-10 border-t border-gray-800/80 py-12 px-4 text-center text-sm text-gray-500">
        <p>© 2026 ScaleFlow. All rights reserved. Official AppSumo Lifetime Partner Offer.</p>
      </footer>
    </div>
  );
}
