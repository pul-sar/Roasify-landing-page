import { TrendingUp, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthLayoutProps {
  children: React.ReactNode;
  onBackToHome?: () => void;
}

export function AuthLayout({ children, onBackToHome }: AuthLayoutProps) {
  const handleBack = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      window.history.pushState({}, "", "/");
      window.dispatchEvent(new Event("popstate"));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Ambient Background Glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/20"
        style={{ filter: "blur(120px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-indigo-600/20"
        style={{ filter: "blur(120px)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      {/* Back to Home Button */}
      <div className="absolute left-6 top-6 z-20 lg:left-10 lg:top-10">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="gap-2 px-4 text-slate-300 hover:bg-white/5 hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-4 text-center">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/40">
                <TrendingUp className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                ROAS<span className="text-blue-400">ify</span>
              </span>
            </div>
          </div>

          {/* Form Card */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl backdrop-blur-xl">
            {children}
          </div>

          {/* Support Notice */}
          <p className="mt-8 text-center text-sm text-slate-400">
            Need assistance? Contact our team at{" "}
            <a
              href="mailto:support@scaleflow.site"
              className="font-medium text-blue-400 underline-offset-4 hover:text-blue-300 hover:underline"
            >
              support@scaleflow.site
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
