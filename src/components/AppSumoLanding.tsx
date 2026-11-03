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
      <div className="absolute top-[35%] left-1/4 w-[700px] h-[500px] bg-indigo-600/10 blur-[180px] rounded-full pointer-events-none" />

      {/* 1. Top Announcement Banner */}
      <div className="relative z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-3 px-4 text-xs md:text-sm font-bold flex items-center justify-center gap-3 shadow-xl">
        <span>🎉 AppSumo Lifetime Partner – Unlock Permanent Access & VIP Updates!</span>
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
      <section className="relative z-10 pt-28 pb-20 px-4 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wider mb-6 backdrop-blur">
          <span>🚀</span> The #1 AI Profit Intelligence Engine For Meta Ads
        </div>
        <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-[1.1]">
          Stop Guessing ROAS. Get True Net Profit Verdicts.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-3xl mx-auto font-normal leading-relaxed">
          Upload your Facebook Ads exports, let our AI factor in true COGS, shipping, and fees, and get instant bottom-line verdicts: <span className="text-white font-semibold">Scale, Optimize, or Kill.</span>
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Button 
            onClick={handleRedeemClick} 
            className="px-8 py-4 text-lg font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-2xl shadow-blue-600/40 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            ⚡ Activate Your AppSumo Code Now
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-4">🔒 One-time purchase. No monthly subscriptions. Lifetime access guaranteed.</p>
      </section>

      {/* 4. Trust Stats Bar */}
      <section className="relative z-10 py-10 border-y border-gray-800/60 bg-[#0B0F19]/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-white">$42M+</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Ad Spend Analyzed</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-white">99.4%</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">COGS Accuracy</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-white">3,850+</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Media Buyers Scaling</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-white">60 Sec</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">CSV Parse Speed</div>
          </div>
        </div>
      </section>

      {/* 5. Instant Insights Dashboard Preview */}
      <section className="relative z-10 py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">Executive Overview</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3">See your campaigns like never before.</h2>
        </div>

        <div className="bg-[#0B0F19]/90 border border-gray-800/80 rounded-3xl p-6 md:p-10 shadow-2xl shadow-blue-950/30 backdrop-blur-xl">
          <div className="flex items-center justify-between pb-6 border-b border-gray-800/80">
            <div>
              <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">Instant Insights</span>
              <h3 className="text-xl font-extrabold text-white mt-1">AI-parsed performance summary</h3>
            </div>
            <span className="text-xs bg-gray-900/80 text-gray-300 px-3.5 py-1.5 rounded-lg border border-gray-800 font-mono">campaign_data_Q4.csv</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="space-y-6">
              <div className="bg-[#030712] p-6 rounded-2xl border border-gray-800/80 shadow-inner">
                <span className="text-xs text-gray-400 font-semibold tracking-wider">NET PROFIT</span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-4xl font-black text-white">$48,915</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">↗ +18.2%</span>
                </div>
                <span className="text-xs text-gray-500 mt-2 block">vs. previous 7 days</span>
              </div>

              <div className="bg-[#030712] p-6 rounded-2xl border border-gray-800/80 shadow-inner">
                <span className="text-xs text-gray-400 font-semibold tracking-wider">TRUE ROAS</span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-4xl font-black text-white">4.26x</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">↗ Healthy</span>
                </div>
                <span className="text-xs text-gray-500 mt-2 block">Target: 3.00x</span>
              </div>
            </div>

            <div className="bg-[#030712] p-6 rounded-2xl border border-gray-800/80 flex flex-col justify-between">
              <div>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">SCALING RECOMMENDATIONS</span>
                <div className="space-y-5 mt-5">
                  <div className="border-b border-gray-800/80 pb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-white">Scale 'Lookalike · Warm Audience'</span>
                      <span className="text-[10px] bg-blue-500/20 text-blue-400 font-extrabold px-2 py-0.5 rounded border border-blue-500/30">HIGH PRIORITY</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">Increase budget by 20%. Sustained 5.35x ROAS over 7 days.</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-white">Pause 'Cart Abandonment v3'</span>
                      <span className="text-[10px] bg-amber-500/20 text-amber-400 font-extrabold px-2 py-0.5 rounded border border-amber-500/30">ACTION NEEDED</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">ROAS dropped to 1.6x. Reallocate $3,200 budget to top performers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Net Margin Engine Section */}
      <section className="relative z-10 py-24 px-4 max-w-5xl mx-auto text-center border-t border-gray-800/40">
        <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">AI Net Margin Engine</span>
        <h2 className="text-4xl md:text-6xl font-black text-white mt-4">Revenue isn't profit.</h2>
        <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
          See what your Facebook campaigns are actually generating after true COGS with AI accuracy.
        </p>

        <div className="mt-12 bg-[#0B0F19] border border-gray-800/80 rounded-3xl p-8 max-w-xl mx-auto space-y-4 shadow-2xl">
          <div className="flex justify-between items-center bg-[#030712] p-5 rounded-2xl border border-gray-800">
            <span className="text-gray-400 font-bold text-sm">REVENUE</span>
            <span className="text-2xl font-black text-white">$100,545</span>
          </div>
          <div className="text-gray-600 font-bold text-xl">↓</div>
          <div className="flex justify-between items-center bg-[#030712] p-5 rounded-2xl border border-gray-800">
            <span className="text-gray-400 font-bold text-sm">COGS & AD SPEND</span>
            <span className="text-2xl font-black text-rose-400">-$51,630</span>
          </div>
          <div className="text-gray-600 font-bold text-xl">↓</div>
          <div className="flex justify-between items-center bg-blue-600/10 p-6 rounded-2xl border border-blue-500/30 shadow-lg shadow-blue-500/5">
            <span className="text-blue-400 font-extrabold text-sm tracking-wider">AI NET PROFIT</span>
            <span className="text-3xl font-black text-white">$48,915</span>
          </div>
        </div>
      </section>

      {/* 7. Features Grid Section */}
      <section className="relative z-10 py-24 px-4 max-w-7xl mx-auto border-t border-gray-800/40">
        <div className="text-center mb-16">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">Built for Media Buyers</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-4">Everything you need to scale profitably.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl hover:border-blue-500/50 transition-all shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">💰</div>
            <h3 className="text-xl font-bold text-white">True Net Margin</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Calculate actual bottom-line profit factoring in product COGS, shipping, and ad spend automatically.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl hover:border-blue-500/50 transition-all shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">🎯</div>
            <h3 className="text-xl font-bold text-white">Break-even & MAAC</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost without manual math.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800/80 p-8 rounded-3xl hover:border-blue-500/50 transition-all shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl mb-6">🛡️</div>
            <h3 className="text-xl font-bold text-white">AI Budget Protection</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Spot underperforming ad sets draining your margin before they waste your weekly budget with smart alerts.</p>
          </div>
        </div>
      </section>

      {/* 8. Verdicts Section */}
      <section className="relative z-10 py-24 px-4 max-w-6xl mx-auto text-center border-t border-gray-800/40">
        <h2 className="text-3xl md:text-5xl font-black text-white">Three steps to complete financial clarity.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left">
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-emerald-500/30 shadow-xl shadow-emerald-500/5">
            <span className="text-emerald-400 text-xs font-black uppercase tracking-wider bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">SCALE</span>
            <h3 className="text-2xl font-bold text-white mt-4">Profitable Campaigns</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">For campaigns that exceed your financial target after true COGS and show strong signals.</p>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-amber-500/30 shadow-xl shadow-amber-500/5">
            <span className="text-amber-400 text-xs font-black uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-md border border-amber-500/20">OPTIMIZE</span>
            <h3 className="text-2xl font-bold text-white mt-4">Thin Margin Campaigns</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Campaigns showing potential but need algorithmic margin improvement or creative refreshes.</p>
          </div>

          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-rose-500/30 shadow-xl shadow-rose-500/5">
            <span className="text-rose-400 text-xs font-black uppercase tracking-wider bg-rose-500/10 px-3 py-1 rounded-md border border-rose-500/20">KILL</span>
            <h3 className="text-2xl font-bold text-white mt-4">Loss-Making Ads</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">Automatically flag ads destroying net profit before they burn through your capital.</p>
          </div>
        </div>
      </section>

      {/* 9. AppSumo Lifetime Pricing Tiers Section */}
      <section className="relative z-10 py-24 px-4 max-w-7xl mx-auto text-center border-t border-gray-800/40">
        <div className="mb-20">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-md border border-blue-500/20">
            AppSumo Lifetime Tiers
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
          <div className="bg-[#0B0F19] border border-gray-800/80 rounded-3xl p-8 flex flex-col justify-between shadow-2xl hover:border-gray-700 transition-all">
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
          <div className="bg-[#0B0F19] border border-gray-800/80 rounded-3xl p-8 flex flex-col justify-between shadow-2xl hover:border-gray-700 transition-all">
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

      {/* 10. Testimonials Section */}
      <section className="relative z-10 py-24 px-4 max-w-7xl mx-auto border-t border-gray-800/40 text-center">
        <span className="text-blue-500 text-xs font-bold uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20">Social Proof</span>
        <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-14">Loved by performance marketers worldwide.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800/80 shadow-2xl">
            <p className="text-sm text-gray-300 leading-relaxed">"Managing $1M+ ad spend across 12 clients was spreadsheet hell. ScaleFlow's Net Margin dashboard gave us exact COGS clarity."</p>
            <span className="block mt-6 text-xs font-extrabold text-white uppercase tracking-wider">— Marcus Vance, Lead Media Buyer</span>
          </div>
          <div className="bg-[#0B0F19] p-8 rounded-3xl border border-gray-800/80 shadow-2xl">
            <p className="text-sm text-gray-300 leading-relaxed">"Finally, an AI-powered app that bypasses surface-level Meta ROAS and gives clear Scale/Kill verdicts based on true profit."</p>
            <span className="block mt-6 text-xs font-extrabold text-white uppercase tracking-wider">— David Sterling, Growth Lead</span>
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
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

      {/* 12. Footer */}
      <footer className="relative z-10 border-t border-gray-800/80 py-12 px-4 text-center text-sm text-gray-500">
        <p>© 2026 ScaleFlow. All rights reserved. Official AppSumo Lifetime Partner Offer.</p>
      </footer>
    </div>
  );
}
