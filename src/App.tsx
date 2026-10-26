import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ClerkProvider, SignedIn, SignedOut, SignUp as ClerkSignUp, SignInButton, UserButton } from "@clerk/clerk-react";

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
      afterSignOutUrl={APP_URL}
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

        {/* أزرار الهيدر: Sign In و Start Trial / User Button إيلا كان مسجل */}
        <div className="absolute top-4 right-6 z-50 flex items-center gap-3">
          <SignedOut>
            <SignInButton mode="modal" forceRedirectUrl={APP_URL}>
              <button className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition-all">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <a 
              href={APP_URL} 
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-lg transition-all"
            >
              Go to Dashboard &rarr;
            </a>
            <UserButton afterSignOutUrl={APP_URL} />
          </SignedIn>
        </div>

        {/* Navbar */}
        <Navbar onStartTrial={handleStartTrial} />

        <main className="relative z-10">
          <SignedOut>
            {currentPage === "signup" ? (
              <div className="flex min-h-[80vh] items-center justify-center p-4">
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
              <Hero onSignUp={handleStartTrial} />
            )}
          </SignedOut>

          <SignedIn>
            <div className="flex min-h-[70vh] flex-col items-center justify-center text-center p-4">
              <h2 className="text-3xl font-bold mb-4">Welcome back to ROASify!</h2>
              <p className="text-slate-400 mb-6 max-w-md">You are signed in. Click below to launch your application dashboard.</p>
              <a 
                href={APP_URL} 
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all"
              >
                Launch Dashboard &rarr;
              </a>
            </div>
          </SignedIn>
        </main>
      </div>
    </ClerkProvider>
  );
}
