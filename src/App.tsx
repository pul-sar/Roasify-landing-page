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
      {/* إيلا كان اليوزر مسجل دخول، كنوجّهوه ديريكت للتطبيق الخارجي باش ما تبقاش الصفحة بيضاء */}
      <SignedIn>
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white p-4">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">You are already signed in!</h2>
            <p className="text-slate-400 text-sm">Click below to access your Roasify dashboard.</p>
            <a 
              href={APP_URL}
              className="inline-block rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-400 hover:to-blue-500"
            >
              Open Dashboard &rarr;
            </a>
          </div>
        </div>
      </SignedIn>

      {/* إيلا ما كانش مسجل، كنوريوه الـ Landing Page العادية */}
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
            {/* Background Glows */}
            <div
              className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/20"
              style={{ filter: "blur(120px)" }}
            />
            <div
              className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-indigo-600/20"
              style={{ filter: "blur(120px)" }}
            />

            {/* Navbar */}
            <Navbar />
            
            <main className="relative z-10">
              {/* Hero Section */}
              <Hero onSignUp={handleStartTrial} />

              {/* Dashboard Preview Section */}
              <Dashboard />
            </main>
          </div>
        )}
      </SignedOut>
    </ClerkProvider>
  );
}
