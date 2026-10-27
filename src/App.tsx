import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { ResetPassword } from "@/components/ResetPassword";
import { Privacy } from "@/components/Privacy";
import { Terms } from "@/components/Terms";
import { Refund } from "@/components/Refund";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(() => {
    if (typeof window === "undefined") return "/";
    
    const urlParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash;

    // فحص شامل واش الـ URL جاي من إيميل الاسترجاع (سواء في الـ Hash أو الـ Query Params)
    if (
      hash.includes("type=recovery") || 
      hash.includes("access_token") || 
      urlParams.has("code") || 
      urlParams.has("type")
    ) {
      return "/reset-password";
    }
    
    return window.location.pathname;
  });

  useEffect(() => {
    const checkAndRedirect = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const hash = window.location.hash;

      if (
        hash.includes("type=recovery") || 
        hash.includes("access_token") || 
        urlParams.has("code") || 
        urlParams.has("type")
      ) {
        setCurrentRoute("/reset-password");
      } else {
        setCurrentRoute(window.location.pathname);
      }
    };

    window.addEventListener("popstate", checkAndRedirect);
    return () => window.removeEventListener("popstate", checkAndRedirect);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentRoute(path);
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
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white antialiased">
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
      </main>
    </div>
  );
}
