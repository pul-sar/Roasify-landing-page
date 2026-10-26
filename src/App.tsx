import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClerkProvider } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = "pk_live_Y2xlcmsucm9hc2lmeS1pby52ZXJjZWwuYXBwJA";

export default function App() {
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
        <Navbar />
        <main className="relative z-10">
          <Hero />
        </main>
      </div>
    </ClerkProvider>
  );
}
