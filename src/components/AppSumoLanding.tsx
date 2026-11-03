import React from 'react';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Features } from './Features';
import { InstantInsights } from './InstantInsights';
import { Testimonials } from './Testimonials';
import { PricingFooter } from './PricingFooter';
import { Button } from './ui/button';

export default function AppSumoLanding() {
  const handleRedeemClick = () => {
    // Direct redirection to the platform's code redemption page
    window.location.href = 'https://plateform.scaleflow.site/redeem';
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500 selection:text-white">
      {/* 1. Clean AppSumo Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-3 px-4 text-sm font-bold flex items-center justify-center gap-3 shadow-lg">
        <span>🎉 AppSumo Lifetime Partner – Unlock Your Permanent Access Now!</span>
        <button 
          onClick={handleRedeemClick} 
          className="bg-white text-blue-600 px-3 py-1 rounded-lg text-xs font-extrabold hover:bg-gray-100 transition-colors cursor-pointer shadow"
        >
          Redeem Code &rarr;
        </button>
      </div>

      {/* 2. Navigation Bar */}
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

      {/* 3. Main Hero Section */}
      <Hero />

      {/* 4. Dashboard / Insights Preview */}
      <InstantInsights />

      {/* 5. Features Section */}
      <Features />

      {/* 6. Testimonials Section */}
      <Testimonials />

      {/* 7. AppSumo Pricing Tiers Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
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
          <div className="bg-[#0B0F19] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between shadow-xl relative">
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
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer"
              >
                Activate Tier 1
              </Button>
            </div>
          </div>

          {/* Tier 2 (Highlighted) */}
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
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-600/30"
              >
                Activate Tier 2
              </Button>
            </div>
          </div>

          {/* Tier 3 */}
          <div className="bg-[#0B0F19] border border-gray-800 rounded-2xl p-8 flex flex-col justify-between shadow-xl relative">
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
                className="w-full py-3 font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all cursor-pointer"
              >
                Activate Tier 3
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Footer & FAQ */}
      <PricingFooter />
    </div>
  );
}
