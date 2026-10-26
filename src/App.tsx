import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignUp } from "@/components/SignUp"; // صفحة التسجيل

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

      <Navbar onStartTrial={handleStartTrial} />
      <main className="relative z-10">
        <Hero onSignUp={handleStartTrial} />
      </main>
    </div>
  );
}
