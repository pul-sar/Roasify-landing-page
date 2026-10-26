import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ClerkProvider, SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";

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

        {/* أزرار Sign In و Start 7-Day Free Trial في الهيدر بـ Modal باش اللاندينج باج تبقى باينة كاملة */}
        <div className="absolute top-4 right-6 z-50 flex items-center gap-3">
          <SignedOut>
            <SignInButton mode="modal" forceRedirectUrl={APP_URL}>
              <button className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition-all">
                Sign In
              </button>
            </SignInButton>
            
            <SignUpButton mode="modal" forceRedirectUrl={APP_URL}>
              <button className="text-xs font-semibold px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-all">
                Start 7-Day Free Trial
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <a 
              href={APP_URL} 
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-lg transition-all"
            >
              Go to Dashboard &rarr;
            </a>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Mo7tawa dyal l-page kaml bayn w m9ad */}
        <main className="relative z-10">
          <Hero />
        </main>
      </div>
    </ClerkProvider>
  );
}
