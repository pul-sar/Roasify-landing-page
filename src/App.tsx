import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { ClerkProvider, SignedIn, SignedOut, SignUp as ClerkSignUp } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = "pk_live_Y2xlcmsucm9hc2lmeS1pby52ZXJjZWwuYXBwJA";
const APP_URL = "https://roasify-pulse.vercel.app/";

export default function App() {
  return (
    <ClerkProvider 
      publishableKey={PUBLISHABLE_KEY} 
      signInForceRedirectUrl={APP_URL}
      signUpForceRedirectUrl={APP_URL}
      afterSignOutUrl="/"
    >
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
          <Hero />

          {/* Dashboard Preview / Section */}
          <Dashboard />
        </main>
      </div>
    </ClerkProvider>
  );
}
