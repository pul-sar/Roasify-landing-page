import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { ClerkProvider, SignedIn, SignedOut, SignUp as ClerkSignUp } from "@clerk/clerk-react";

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
      signInForceRedirectUrl={APP_URL}
      signUpForceRedirectUrl={APP_URL}
      afterSignOutUrl="/"
    >
      <SignedIn>
        {/* Ila kan msjjl, kaytched lih l-dashboard wla kaytwjah l app kharijiya */}
        <div className="relative min-h-screen bg-slate-950 text-white">
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold mb-4">Welcome back to Roasify!</h2>
            <a 
              href={APP_URL} 
              className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all"
            >
              Go to Dashboard &rarr;
            </a>
          </div>
        </div>
      </SignedIn>
      
      <SignedOut>
        {currentPage === "signup" ? (
          <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
            <div className="w-full max-w-md">
              <button 
                onClick={handleNavigateHome} 
                className="mb-4 text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
              >
                &larr; Back to Home
              </button>
              <ClerkSignUp routing="path" path="/sign-up" forceRedirectUrl={APP_URL} />
            </div>
          </div>
        ) : (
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

            {/* Navbar */}
            <Navbar onStartTrial={handleStartTrial} />
            
            <main className="relative z-10">
              {/* Hero Section */}
              <Hero onSignUp={handleStartTrial} />

              {/* Live Preview Dashboard Component li kan f src/components/Dashboard.tsx */}
              <Dashboard />
            </main>
          </div>
        )}
      </SignedOut>
    </ClerkProvider>
  );
}
