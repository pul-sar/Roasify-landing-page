import { motion } from "framer-motion";
import { Check, ArrowRight, TrendingUp, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function PricingFooter() {
  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const paddle = (window as any).Paddle;
      const targetPriceId = import.meta.env.VITE_PADDLE_PRICE_ID || "pri_01m7g7t5nd4z9r0vv62v97qgrx";
      
      if (paddle) {
        if (typeof paddle.Initialize === "function" && !(window as any).hasPaddleInitialized) {
          paddle.Initialize({
            token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN || "test_1234567890abcdef",
          });
          (window as any).hasPaddleInitialized = true;
        }

        if (typeof paddle.Checkout?.open === "function") {
          paddle.Checkout.open({
            items: [
              {
                priceId: targetPriceId,
                quantity: 1,
              },
            ],
          });
          return;
        }
      }

      window.history.pushState({}, "", "/signup");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (error) {
      console.error("Paddle checkout error:", error);
      window.history.pushState({}, "", "/signup");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  };

  return (
    <>
      {/* PRICING SECTION */}
      <section id="pricing" className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Profitability Audit
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One Plan. Unlimited Scale.
          </h2>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-md"
        >
          <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-slate-900/60 p-8 text-center shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
            <div className="relative">
              <h3 className="text-xl font-semibold text-white">ScaleFlow Pro</h3>
              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="font-serif text-5xl font-bold text-white">$99</span>
                <span className="text-lg font-medium text-slate-400">/ month</span>
              </div>
              
              {/* Added 1 User indicator */}
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-800/80 px-3 py-1 text-xs font-medium text-blue-300 border border-blue-500/20">
                <User className="h-3.5 w-3.5 text-blue-400" />
                <span>For 1 User / Seat</span>
              </div>

              <div className="mt-8 space-y-3 text-left">
                {[
                  "Unlimited Facebook Ad Accounts & Client Stores",
                  "AI Media Buyer Copilot (600 Queries / month)",
                  "AI-Powered Facebook Ads analysis",
                  "Smart data parsing & quarantine",
                  "True ROAS & COGS tracking",
                  "Net Profit analysis Engine",
                  "Automated Scale / Optimize / Kill verdicts",
                  "AI Creative fatigue analysis",
                  "Real-Time Budget bleed protection",
                  "Executive PDF & CSV reports",
                  "1 User / Seat Access",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/15">
                      <Check className="h-3 w-3 text-blue-300" />
                    </div>
                    <span className="text-sm text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleBuyNow}
                className="mt-8 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
              >
                Buy Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <p className="mt-4 text-xs text-slate-500">
                Instant access · Instant setup · Cancel anytime
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/5 bg-slate-950/50 mt-20">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <div className="col-span-1">
              <a href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
                  <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  Scale<span className="text-blue-400">flow</span>
                </span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                AI-Powered Facebook Ads profitability analysis for performance marketers.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="#pricing" className="text-sm text-slate-400 hover:text-blue-400">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Account</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/signin" className="text-sm text-slate-400 hover:text-blue-400">Sign In</a></li>
                <li><a href="/signup" className="text-sm text-slate-400 hover:text-blue-400">Sign Up</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/terms" className="text-sm text-slate-400 hover:text-blue-400">Terms of Service</a></li>
                <li><a href="/privacy" className="text-sm text-slate-400 hover:text-blue-400">Privacy Policy</a></li>
                <li><a href="/refund" className="text-sm text-slate-400 hover:text-blue-400">Refund Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} ScaleFlow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
