import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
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
      afterSignOutUrl={APP_URL}
      signInForceRedirectUrl={APP_URL}
      signUpForceRedirectUrl={APP_URL}
    >
      <SignedIn>
        {/* Eila kan msjjl dokhol, ghadi ytwajjh b l-force l l-link dyal l-app */}
        {window.location.href = APP_URL}
      </SignedIn>
      <SignedOut>
        {currentPage === "signup" ? (
          <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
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
            <main className="relative z-10">
              <Hero onSignUp={handleStartTrial} />
            </main>
          </div>
        )}
      </SignedOut>
    </ClerkProvider>
  );
}
