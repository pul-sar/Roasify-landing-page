import React from 'react';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Starter Media Buyer",
      price: 49,
      billing: "Billed monthly",
      description: "Essential analytics for solo media buyers and small e-com stores.",
      popular: false,
      features: [
        "Max 2 Ad Accounts / Client Stores",
        "1 to 2 Daily Analytics Updates",
        "Last 30 Days Data History",
        "Zero-Pixel Manual Input",
        "True Net Profit & ROAS Calculator",
        "Standard Email Support",
      ],
      ctaText: "Get Started Basic",
    },
    {
      name: "Agency & Pro Scale (Annual)",
      price: 79,
      billing: "Billed annually ($948/year)",
      description: "Full platform power with maximum savings for scaling agencies.",
      popular: true,
      features: [
        "Unlimited Facebook Ad Accounts & Client Stores",
        "Unlimited Daily Analytics Updates",
        "Unlimited Full Data History",
        "Unlimited CSV & White-Label PDF Reports",
        "AI Creative Fatigue & Burnout Predictor",
        "Multi-Campaign Comparative Matrix",
        "Real-Time AI Budget Bleed Protection",
        "Priority Email & Live Chat Support",
      ],
      ctaText: "Get Pro Access (Best Value)",
    },
    {
      name: "Agency & Pro Scale (Monthly)",
      price: 99,
      billing: "Billed monthly",
      description: "Full platform access with flexible month-to-month terms.",
      popular: false,
      features: [
        "Unlimited Facebook Ad Accounts & Client Stores",
        "Unlimited Daily Analytics Updates",
        "Unlimited Full Data History",
        "Unlimited CSV & White-Label PDF Reports",
        "AI Creative Fatigue & Burnout Predictor",
        "Multi-Campaign Comparative Matrix",
        "Real-Time AI Budget Bleed Protection",
        "Priority Email & Live Chat Support",
      ],
      ctaText: "Get Pro Monthly",
    },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Flexible Pricing For Solo Media Buyers & Agencies
          </h2>
          <p className="text-slate-400 text-lg">
            Choose the plan that fits your scale. Upgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 bg-slate-900/80 border transition-all duration-200 ${
                plan.popular 
                  ? 'border-blue-500 shadow-xl shadow-blue-500/20 relative scale-105 bg-slate-900' 
                  : 'border-slate-800 hover:border-slate-700'
              } flex flex-col justify-between`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                  BEST VALUE
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-extrabold tracking-tight">
                      ${plan.price}
                    </span>
                    <span className="text-slate-400 font-medium">/ month</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 font-medium">
                    {plan.billing}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 border-t border-slate-800 pt-6">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="text-blue-500 font-bold">✓</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
