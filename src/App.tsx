import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { X } from "lucide-react";

export default function App() {
  const [authMode, setAuthMode] = useState<"none" | "signin" | "signup">("none");

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
      {/* Background Glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/20"
        style={{ filter: "blur(120px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-indigo-600/20"
        style={{ filter: "blur(120px)" }}
      />

      {/* Navbar with triggers */}
      <Navbar
        onOpenSignIn={() => setAuthMode("signin")}
        onOpenSignUp={() => setAuthMode("signup")}
      />
      
      <main className="relative z-10">
        <Hero />
      </main>

      {/* Simple Auth Modal Overlay */}
      {authMode !== "none" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setAuthMode("none")}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center py-6">
              <h2 className="text-2xl font-bold mb-2">
                {authMode === "signin" ? "Sign In" : "Start 7-Day Free Trial"}
              </h2>
              <p className="text-sm text-slate-400 mb-6">
                Le formulaire est en cours de chargement...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
