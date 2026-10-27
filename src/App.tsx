import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PricingFooter } from "@/components/PricingFooter";
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { ResetPassword } from "@/components/ResetPassword";
import { Privacy } from "@/components/Privacy";
import { Terms } from "@/components/Terms";
import { Refund } from "@/components/Refund";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const handlePopState = () => setCurrentRoute(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentRoute(path);
    window.scrollTo(0, 0);
  };

  // 1. Sign In Page
  if (currentRoute === "/signin" || currentRoute === "/login") {
    return <SignIn />;
  }

  // 2. Sign Up Page
  if (currentRoute === "/signup") {
    return <SignUp />;
  }

  // 3. Reset Password Page
  if (currentRoute === "/reset-password") {
    return <ResetPassword />;
  }

  // 4. Legal Pages
  if (currentRoute === "/privacy") {
    return <Privacy />;
  }
  if (currentRoute === "/terms") {
    return <Terms />;
  }
  if (currentRoute === "/refund") {
    return <Refund />;
  }

  // 5. Landing Page
  return (
    <div 
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased"
      onClick={(e) => {
        const target = (e.target as HTMLElement).closest("a");
        if (target && target.getAttribute("href")?.startsWith("/")) {
          const href = target.getAttribute("href");
          if (href && !href.startsWith("http")) {
            e.preventDefault();
            navigateTo(href);
          }
        }
      }}
    >
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/20"
        style={{ filter: "blur(120px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-indigo-600/20"
        style={{ filter: "blur(120px)" }}
      />

      <Navbar
        onOpenSignIn={() => navigateTo("/signin")}
        onOpenSignUp={() => navigateTo("/signup")}
      />
      
      <main className="relative z-10">
        <Hero />
        <PricingFooter />
      </main>
    </div>
  );
}
