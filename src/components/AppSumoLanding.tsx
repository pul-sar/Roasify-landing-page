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
      {/* 1. AppSumo Top Announcement Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center py-2 px-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg">
        <span>🎉 Exclusive AppSumo Offer – Activate your Lifetime License!</span>
        <button 
          onClick={handleRedeemClick} 
          className="underline font-bold hover:text-gray-200 transition-colors ml-2 cursor-pointer"
        >
          Activate your code &rarr;
        </button>
      </div>

      {/* 2. Navigation Bar */}
      <Navbar />

      {/* 3. Main Hero Section */}
      <Hero />

      {/* 4. Dashboard / Insights Preview */}
      <InstantInsights />

      {/* 5. Features Section */}
      <Features />

      {/* 6. Testimonials Section */}
      <Testimonials />

      {/* 7. AppSumo Pricing & Lifetime Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <div className="mb-12">
          <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm">
            Official AppSumo Partner
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2 text-white">
            Pay once. Lifetime access.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Skip monthly subscriptions. Use your AppSumo code to unlock ScaleFlow forever.
          </p>
        </div>

        <div className="bg-[#0B0F19] border border-blue-500/30 rounded-2xl p-8 max-w-xl mx-auto shadow-2xl shadow-blue-500/10">
          <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase px-3 py-1 rounded-full">
            AppSumo Lifetime Plan
          </span>
          <div className="mt-6 flex justify-center items-baseline">
            <span className="text-5xl font-extrabold text-white">Promo Code</span>
          </div>
          <p className="text-gray-400 mt-2 text-sm">Includes all Pro features & future updates</p>

          <div className="mt-8 space-y-4">
            <Button 
              onClick={handleRedeemClick} 
              className="w-full py-4 text-lg font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-200 cursor-pointer"
            >
              🚀 Redeem Your AppSumo Code
            </Button>
          </div>
        </div>
      </section>

      {/* 8. Footer & FAQ */}
      <PricingFooter />
    </div>
  );
}
