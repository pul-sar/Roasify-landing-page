import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignUp } from "@/components/SignUp"; // صفحة التسجيل
import { ClerkProvider, SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/clerk-react";

// Application URL on Vercel
const APP_URL = "https://roasify-pulse.vercel.app/";

// Clerk Publishable Key from Environment Variables
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key in environment variables.");
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "signup">("landing");

  const handleStartTrial = () => {
    setCurrentPage("signup");
  };

  const handleNavigateHome = () => {
    setCurrentPage("landing");
  };

  // إلا كانت صفحة الـ signup هي المفتوحة، كيعرضها
  if (currentPage === "signup") {
    return <SignUp onBack={handleNavigateHome} />;
  }

  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
        {/* Ambient Background Glows - نفس الخلفيات ديالك */}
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

        {/* Optional Auth Quick Actions / Integration Wrapper */}
        <div className="absolute top-4 right-4 z-50 flex items-center gap-4">
          <SignedOut>
            <SignInButton forceRedirectUrl={APP_URL}>
              <button className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton forceRedirectUrl={APP_URL}>
              <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <a
              href={APP_URL}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
            >
              Go to Dashboard
            </a>
          </SignedIn>
        </div>

        <Navbar onStartTrial={handleStartTrial} />
        <main className="relative z-10">
          <Hero onSignUp={handleStartTrial} />
        </main>
      </div>
    </ClerkProvider>
  );
}
