import { motion } from "framer-motion";
import { Check, ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function PricingFooter() {
  const handleBuyNow = () => {
    // توجيه المستخدم لزر الشراء المباشر أو صفحة الدفع
    window.location.href = "/signup";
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
            {/* Glow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-blue-500/10"
              style={{ filter: "blur(60px)" }}
            />
            <div className="relative">
              <h3 className="text-xl font-semibold text-white">ROASify Pro</h3>
              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="font-serif text-5xl font-bold text-white">$99</span>
                <span className="text-lg font-medium text-slate-400">/ month</span>
              </div>

              <div className="mt-8 space-y-3 text-left">
                {[
                  "Unlimited Facebook Ad Accounts & Client Stores",
                  "AI-Powered Facebook Ads analysis",
                  "Smart data parsing & quarantine",
                  "True ROAS & COGS tracking",
                  "Net Profit analysis Engine",
                  "Automated Scale / Optimize / Kill verdicts",
                  "AI Creative fatigue analysis",
                  "Real-Time Budget bleed protection",
                  "Executive PDF & CSV reports",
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
                className="mt-8 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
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

      {/* FAQ SECTION */}
      <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              {
                q: "Who is ROASify for?",
                a: "ROASify is built for media buyers, performance marketers, and agencies managing Facebook Ads who need AI precision to understand true profitability.",
              },
              {
                q: "Does ROASify support Facebook Ads data?",
                a: "Yes, ROASify is specifically designed for Facebook Ads data analysis. Simply upload your Facebook Ads export CSV to get started.",
              },
              {
                q: "How does ROASify calculate net profit?",
                a: "Our AI engine factors in your Cost of Goods Sold (COGS) alongside ad spend to calculate your true net profit, rather than just looking at surface-level ROAS.",
              },
              {
                q: "What is campaign quarantine?",
                a: "The quarantine system identifies suspicious, corrupted, or incomplete campaign data and separates it from your reliable performance data to protect your AI analysis.",
              },
              {
                q: "What does SCALE / OPTIMIZE / KILL mean?",
                a: "These are automated AI financial verdicts. SCALE for profitable campaigns, OPTIMIZE for campaigns needing improvement, and KILL for campaigns destroying budget.",
              },
              {
                q: "Can I generate PDF reports?",
                a: "Yes, you can generate professional Executive PDF reports including agency name, date range, strategic notes, and performance summaries.",
              },
              {
                q: "How do I get started?",
                a: "Simply click 'Buy Now' to choose your plan and access your ROASify Pro dashboard immediately.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Absolutely. You can cancel your subscription at any time.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-white/5 bg-slate-900/50 px-6"
              >
                <AccordionItem value={`item-${i}`} className="border-b-0">
                  <AccordionTrigger className="text-left text-base font-medium text-white hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-slate-400">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              </div>
            ))}
          </Accordion>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-900/60 px-6 py-20 text-center shadow-2xl backdrop-blur-xl"
        >
          {/* Glow */}
          <div
            className="pointer-events-none absolute inset-0 bg-blue-600/10"
            style={{ filter: "blur(100px)" }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Stop managing Facebook Ads from spreadsheets.
            </h2>
            <p className="mt-6 text-lg text-slate-400">
              Upload your data. Find the winners. Cut the waste with AI precision. Protect your profit.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <Button
                size="lg"
                onClick={handleBuyNow}
                className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
                style={{ boxShadow: "0 0 40px rgba(59,130,246,0.5)" }}
              >
                Buy Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <p className="text-sm text-slate-500">$99/month · Cancel anytime</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/5 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <div className="col-span-1">
              <a href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
                  <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  ROAS<span className="text-blue-400">ify</span>
                </span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                AI-Powered Facebook Ads profitability analysis for performance marketers.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-3">
                {[
                  { name: "Features", href: "#features" },
                  { name: "How It Works", href: "#how-it-works" },
                  { name: "Pricing", href: "#pricing" },
                  { name: "FAQ", href: "#faq" },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Account</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="/signin"
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    Sign In
                  </a>
                </li>
                <li>
                  <a
                    href="/signup"
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    Sign Up
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-4 space-y-3">
                {[
                  { name: "Terms of Service", href: "https://roasify-pulse.vercel.app/terms" },
                  { name: "Privacy Policy", href: "https://roasify-pulse.vercel.app/privacy" },
                  { name: "Refund Policy", href: "https://roasify-pulse.vercel.app/refund" },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} ROASify. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
