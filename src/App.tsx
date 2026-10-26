import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ClerkProvider, SignedIn, SignedOut, UserButton, SignUp as ClerkSignUp } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = "pk_live_Y2xlcmsucm9hc2lmeS1pby52ZXJjZWwuYXBwJA";
const APP_URL = "https://roasify-pulse.vercel.app/";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "signup">("landing");

  const handleStartTrial = () => {
    setCurrentPage("signup");
  };

  const handleNavigateHome = () => {
    setCurrentPage("landing");
  };

  return (
    <ClerkProvider 
      publishableKey={PUBLISHABLE_KEY} 
      afterSignOutUrl="/"
    >
      <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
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

        <Navbar onStartTrial={handleStartTrial} />

        {/* زر إضافي فاش يكون اليوزر مسجل دخول باش يرجع للـ App ديريكت */}
        <div className="absolute top-5 right-5 z-50 flex items-center gap-4">
          <SignedIn>
            <a 
              href={APP_URL} 
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-lg transition-all"
            >
              Open App &rarr;
            </a>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        <main className="relative z-10">
          {currentPage === "signup" ? (
            <div className="flex min-h-[80vh] items-center justify-center p-4">
              <div className="w-full max-w-md">
                <button 
                  onClick={handleNavigateHome} 
                  className="mb-4 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  &larr; Back to Home
                </button>
                <ClerkSignUp routing="path" path="/sign-up" />
              </div>
            </div>
          ) : (
            <Hero onSignUp={handleStartTrial} />
          )}
        </main>
      </div>
    </ClerkProvider>
  );
}
