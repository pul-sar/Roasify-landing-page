import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignUp } from "@/components/SignUp";
import { SignIn } from "@/components/SignIn";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "signup" | "signin">("landing");

  if (currentPage === "signup") {
    return <SignUp onBack={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "signin") {
    return <SignIn onBack={() => setCurrentPage("landing")} />;
  }

  return (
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

      <Navbar 
        onStartTrial={() => setCurrentPage("signup")}
        onSignIn={() => setCurrentPage("signin")}
      />
      <main className="relative z-10">
        <Hero onSignUp={() => setCurrentPage("signup")} />
      </main>
    </div>
  );
}
