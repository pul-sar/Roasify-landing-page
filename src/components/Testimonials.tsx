import { motion } from "framer-motion";
import { Star, Quote, BadgeCheck, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const testimonials = [
  {
    quote:
      "Managing $1M+ ad spend across 12 clients was spreadsheet hell. ScaleFlow's AI Net Margin dashboard gave our agency exact COGS clarity and automated verdicts to scale profitably.",
    name: "Marcus Vance",
    title: "Lead Media Buyer at ScaleFlow Agency",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=faces&q=80",
    date: "Posted 5 days ago",
  },
  {
    quote:
      "The AI Budget Bleed Protection caught a fatigued creative on Facebook Ads and saved us $3,800 in wasted spend over a single weekend. Essential AI tool.",
    name: "Jessica Miller",
    title: "Founder • Lumina Store",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=faces&q=80",
    date: "Posted 2 weeks ago",
  },
  {
    quote:
      "Finally, an AI-powered app that bypasses surface-level Meta ROAS and gives clear Scale/Kill verdicts based on true bottom-line profit. Setup took less than 2 minutes.",
    name: "David Sterling",
    title: "Growth Lead • Vanguard Media",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=faces&q=80",
    date: "Posted 1 month ago",
  },
];

export function Testimonials() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-72 max-w-3xl rounded-full bg-blue-600/10"
        style={{ filter: "blur(120px)" }}
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
          <Sparkles className="h-3.5 w-3.5" />
          AI-Powered Results · Trusted by Media Buyers
        </span>
        <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Loved by performance marketers worldwide.
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          See how agencies and e-commerce founders are scaling Facebook Ads profitably with ScaleFlow.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex flex-col rounded-2xl border border-white/5 bg-slate-900/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/30 hover:bg-slate-900/70"
          >
            {/* Quote icon */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/15">
                <Quote className="h-5 w-5" />
              </div>
              {/* Star rating */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            {/* Quote text */}
            <p className="flex-1 text-sm leading-relaxed text-slate-300">"{t.quote}"</p>

            {/* Author */}
            <div className="mt-8 flex items-center gap-3 border-t border-white/5 pt-6">
              <Avatar className="h-12 w-12">
                <AvatarImage src={t.image} alt={t.name} />
                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-sm font-bold text-white">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-white">{t.name}</span>
                  <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400">Verified User</span>
                </div>
                <div className="text-xs text-slate-400">{t.title}</div>
              </div>
            </div>

            {/* Date */}
            <div className="mt-4 text-xs text-slate-500">{t.date}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
