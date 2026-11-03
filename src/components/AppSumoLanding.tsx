import React from 'react';
import { Button } from './ui/button';

export default function AppSumoLanding() {
  const handleRedeemClick = () => {
    window.location.href = 'https://plateform.scaleflow.site/redeem';
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500 selection:text-white">
      {/* 1. AppSumo Top Announcement Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-3 px-4 text-sm font-bold flex items-center justify-center gap-3 shadow-lg">
        <span>🎉 AppSumo Lifetime Partner – Unlock Your Permanent Access Now!</span>
        <button 
          onClick={handleRedeemClick} 
          className="bg-white text-blue-600 px-3 py-1 rounded-lg text-xs font-extrabold hover:bg-gray-100 transition-colors cursor-pointer shadow"
        >
          Redeem Code &rarr;
        </button>
      </div>

      {/* 2. Custom Independent Navbar */}
      <header className="border-b border-gray-800 bg-[#030712]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-white">ScaleFlow</span>
            <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-0.5 rounded-full font-semibold border border-blue-500/30">AppSumo VIP</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleRedeemClick} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Activate Lifetime License
            </button>
          </div>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="py-20 px-4 text-center max-w-5xl mx-auto">
        <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
          AI-Powered Facebook Ads Profit Intelligence
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold mt-6 tracking-tight leading-tight">
          Clear Net Profit Verdicts For Media Buyers & Agencies.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-3xl mx-auto">
          Upload your Facebook Ads exports, let our AI Profit Engine factor in true COGS, and get instant financial verdicts: Scale, Optimize, or Kill.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button 
            onClick={handleRedeemClick} 
            className="px-8 py-4 text-lg font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-600/30 cursor-pointer"
          >
            🚀 Activate Your AppSumo Code Now
          </Button>
        </div>
      </section>

      {/* 4. Instant Insights & Dashboard Preview */}
      <section className="py-12 px-4 max-w-6xl mx-auto">
        <div className="bg-[#0B0F19] border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex items-center justify-between pb-6 border-b border-gray-800">
            <div>
              <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">Instant Insights</span>
              <h3 className="text-lg font-bold text-white">AI-parsed performance summary</h3>
            </div>
            <span className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-md border border-gray-700">campaign_data_Q4.csv</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="space-y-6">
              <div className="bg-[#030712] p-5 rounded-xl border border-gray-800/80">
                <span className="text-xs text-gray-400 font-medium">NET PROFIT</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-white">$48,915</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">↗ +18.2%</span>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">vs. previous 7 days</span>
              </div>

              <div className="bg-[#030712] p-5 rounded-xl border border-gray-800/80">
                <span className="text-xs text-gray-400 font-medium">TRUE ROAS</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-white">4.26x</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">↗ Healthy</span>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">Target: 3.00x</span>
              </div>
            </div>

            <div className="bg-[#030712] p-5 rounded-xl border border-gray-800/80">
              <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">SCALING RECOMMENDATIONS</span>
              <div className="space-y-4 mt-4">
                <div className="border-b border-gray-800/60 pb-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">Scale 'Lookalike · Warm Audience'</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 font-bold px-2 py-0.5 rounded">HIGH PRIORITY</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Increase budget by 20%. Sustained 5.35x ROAS over 7 days.</p>
                </div>

                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">Pause 'Cart Abandonment v3'</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded">ACTION NEEDED</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">ROAS dropped to 1.6x. Reallocate $3,200 budget to top performers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Net Margin Engine Section */}
      <section className="py-20 px-4 max-w-5xl mx-auto text-center border-t border-gray-800/60">
        <span className="text-blue-500 text-xs font-bold uppercase tracking-wider">AI Net Margin Engine</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Revenue isn't profit.</h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          See what your Facebook campaigns are actually generating after true COGS with AI accuracy.
        </p>

        <div className="mt-12 bg-[#0B0F19] border border-gray-800 rounded-2xl p-8 max-w-xl mx-auto space-y-4 shadow-xl">
          <div className="flex justify-between items-center bg-[#030712] p-4 rounded-xl border border-gray-800">
            <span className="text-gray-400 font-medium">REVENUE</span>
            <span className="text-xl font-bold text-white">$100,545</span>
          </div>
          <div className="text-gray-500 font-bold text-lg">↓</div>
          <div className="flex justify-between items-center bg-[#030712] p-4 rounded-xl border border-gray-800">
            <span className="text-gray-400 font-medium">COGS & AD SPEND</span>
            <span className="text-xl font-bold text-rose-400">-$51,630</span>
          </div>
          <div className="text-gray-500 font-bold text-lg">↓</div>
          <div className="flex justify-between items-center bg-blue-600/10 p-5 rounded-xl border border-blue-500/30">
            <span className="text-blue-400 font-bold">AI NET PROFIT</span>
            <span className="text-2xl font-extrabold text-white">$48,915</span>
          </div>
        </div>
      </section>

      {/* 6. Features Grid Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-gray-800/60">
        <div className="text-center mb-16">
          <span className="text-blue-500 text-xs font-bold uppercase tracking-wider">Built for Media Buyers</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Everything you need to scale profitably.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0B0F19] border border-gray-800 p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-white">True Net Margin</h3>
            <p className="text-gray-400 text-sm mt-3">Calculate actual bottom-line profit factoring in product COGS, shipping, and ad spend.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800 p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-white">Break-even & MAAC</h3>
            <p className="text-gray-400 text-sm mt-3">Set automatic AI targets for Break-even ROAS and Maximum Allowable Acquisition Cost.</p>
          </div>
          <div className="bg-[#0B0F19] border border-gray-800 p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-white">AI Budget Protection</h3>
            <p className="text-gray-400 text-sm mt-3">Spot underperforming ad sets draining your margin before they waste your budget.</p>
          </div>
        </div>
      </section>

      {/* 7. Verdicts Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto text-center border-t border-gray-800/60">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">Three steps to complete financial clarity.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
          <div className="bg-[#0B0F19] p-6 rounded-2xl border border-emerald-500/20">
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">SCALE</span>
            <h3 className="text-xl font-bold text-white mt-2">Profitable Campaigns</h3>
            <p className="text-gray-400 text-sm mt-2">For campaigns that exceed your financial target after true COGS.</p>
          </div>

          <div className="bg-[#0B0F19] p-6 rounded-2xl border border-amber-500/20">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">OPTIMIZE</span>
            <h3 className="text-xl font-bold text-white mt-2">Thin Margin Campaigns</h3>
            <p className="text-gray-400 text-sm mt-2">Campaigns showing potential but need creative or audience adjustments.</p>
          </div>

          <div className="bg-[#0B0F19] p-6 rounded-2xl border border-rose-500/20">
            <span className="text-rose-400 text-xs font-bold uppercase tracking-wider">KILL</span>
            <h3 className="text-xl font-bold text-white mt-2">Loss-Making Ads</h3>
            <p className="text-gray-400 text-sm mt-2">Automatically flag ads destroying net profit before wasting more budget.</p>
          </div>
        </div>
      </section>

      {/* 8. AppSumo Lifetime Tiers Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center border-t border-gray-800/60">
        <div className="mb-16">
          <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm">
            AppSumo Lifetime Tiers
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2 text-white">
            Choose your tier & scale forever.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            One-time purchase. Select the plan that fits your ad accounts and activate it instantly using your code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          {/* Tier 1 */}
          <div className="bg-[#0B0F19] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 1
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Single License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Perfect for solo media buyers & small stores.</p>
              
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">✓ Up to 2 Ad Accounts</li>
                <li className="flex items-center gap-2">✓ True Net Margin Calculator</li>
                <li className="flex items-center gap-2">✓ AI Scale & Kill Verdicts</li>
                <li className="flex items-center gap-2">✓ Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-8">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer"
              >
                Redeem Tier 1
              </Button>
            </div>
          </div>

          {/* Tier 2 */}
          <div className="bg-[#0B0F19] border-2 border-blue-500 rounded-2xl p-8 flex flex-col justify-between shadow-2xl shadow-blue-500/10 relative transform md:-translate-y-2">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs uppercase font-extrabold px-3 py-1 rounded-full">
              Most Popular
            </div>
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 2
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Double License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Ideal for growing media buyers & scaling brands.</p>
              
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">✓ Up to 6 Ad Accounts</li>
                <li className="flex items-center gap-2">✓ Advanced AI Budget Protection</li>
                <li className="flex items-center gap-2">✓ Priority Support & Features</li>
                <li className="flex items-center gap-2">✓ Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-8">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer shadow-lg shadow-blue-600/30"
              >
                Redeem Tier 2
              </Button>
            </div>
          </div>

          {/* Tier 3 */}
          <div className="bg-[#0B0F19] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
                Tier 3
              </span>
              <div className="mt-6">
                <span className="text-3xl font-extrabold text-white">Agency License</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm">Built for agencies managing multiple client stores.</p>
              
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">✓ Unlimited Ad Accounts</li>
                <li className="flex items-center gap-2">✓ Team Member Access</li>
                <li className="flex items-center gap-2">✓ Executive PDF Reports</li>
                <li className="flex items-center gap-2">✓ VIP Lifetime Updates</li>
              </ul>
            </div>
            <div className="mt-8">
              <Button 
                onClick={handleRedeemClick} 
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer"
              >
                Redeem Tier 3
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-gray-800/60 text-center">
        <span className="text-blue-500 text-xs font-bold uppercase tracking-wider">Social Proof</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-12">Loved by performance marketers worldwide.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          <div className="bg-[#0B0F19] p-6 rounded-xl border border-gray-800">
            <p className="text-sm text-gray-300">"Managing $1M+ ad spend across 12 clients was spreadsheet hell. ScaleFlow's Net Margin dashboard gave us exact COGS clarity."</p>
            <span className="block mt-4 text-xs font-bold text-white">— Marcus Vance, Lead Media Buyer</span>
          </div>
          <div className="bg-[#0B0F19] p-6 rounded-xl border border-gray-800">
            <p className="text-sm text-gray-300">"Finally, an AI-powered app that bypasses surface-level Meta ROAS and gives clear Scale/Kill verdicts based on true profit."</p>
            <span className="block mt-4 text-xs font-bold text-white">— David Sterling, Growth Lead</span>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="py-20 px-4 max-w-4xl mx-auto border-t border-gray-800/60">
        <h2 className="text-3xl font-extrabold text-center text-white mb-10">Frequently asked questions</h2>
        <div className="space-y-4">
          <div className="bg-[#0B0F19] p-5 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white">How do I activate my AppSumo code?</h4>
            <p className="text-sm text-gray-400 mt-2">Click any "Redeem Tier" button above, sign in, and enter your AppSumo license key on the platform redemption page.</p>
          </div>
          <div className="bg-[#0B0F19] p-5 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white">How does ScaleFlow calculate true net margin?</h4>
            <p className="text-sm text-gray-400 mt-2">We combine your Facebook Ads spend with your product COGS and shipping costs to calculate actual bottom-line net profit per campaign.</p>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="border-t border-gray-800 py-12 px-4 text-center text-sm text-gray-500">
        <p>© 2026 ScaleFlow. All rights reserved. Official AppSumo Lifetime Partner Offer.</p>
      </footer>
    </div>
  );
}
