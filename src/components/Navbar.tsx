import { TrendingUp } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg">
            <TrendingUp className="h-5 w-5" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-white">
            ROAS<span className="text-blue-400">ify</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white">Features</a>
          <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white">Pricing</a>
          <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white">FAQ</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a
            href="#pricing"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Start Free Trial
          </a>
        </div>
      </nav>
    </header>
  );
}
