import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Menu, X, Zap } from "lucide-react";
import { Button } from "./ui/button";

interface NavbarProps {
  onOpenSignIn?: () => void;
  onOpenSignUp?: () => void;
}

export function Navbar({ onOpenSignIn, onOpenSignUp }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  // دالة موحدة للتعامل مع زر التجربة المجانية (التمرير لقسم الأسعار أو فتح صفحة التسجيل)
  const handleFreeTrialClick = () => {
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth" });
    } else if (onOpenSignUp) {
      onOpenSignUp();
    } else {
      window.history.pushState({}, "", "/signup");
      window.dispatchEvent(new Event("popstate"));
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-2 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-slate-950/80 backdrop-blur-xl shadow-lg pt-0"
          : "border-b border-white/5 bg-slate-950/60 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
            <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-white">
            Scale<span className="text-blue-400">flow</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-blue-400 to-indigo-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={onOpenSignIn}
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white cursor-pointer"
          >
            Sign In
          </button>

          <Button
            onClick={handleFreeTrialClick}
            className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
            style={{ boxShadow: "0 0 20px rgba(59,130,246,0.4)" }}
          >
            <span className="relative z-10 flex items-center">
              <Zap className="mr-2 h-4 w-4 fill-blue-200 text-blue-100" />
              Start 3-Day Free Trial
            </span>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 hover:text-white md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-4 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-base font-medium text-slate-300 transition-colors hover:text-blue-300"
                >
                  {link.label}
                </a>
              ))}
              <div className="space-y-3 border-t border-white/5 pt-4">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSignIn?.();
                  }}
                  className="block w-full text-left text-base font-medium text-slate-300 transition-colors hover:text-blue-300 cursor-pointer"
                >
                  Sign In
                </button>

                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    handleFreeTrialClick();
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 cursor-pointer"
                  style={{ boxShadow: "0 0 20px rgba(59,130,246,0.4)" }}
                >
                  <Zap className="mr-2 h-4 w-4 fill-blue-200 text-blue-100" />
                  Start 3-Day Free Trial
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
