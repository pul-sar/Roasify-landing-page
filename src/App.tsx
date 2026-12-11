import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { ResetPassword } from "@/components/ResetPassword";
import { Privacy } from "@/components/Privacy";
import { Terms } from "@/components/Terms";
import { Refund } from "@/components/Refund";
import { Contact } from "@/components/Contact";
// Note: Replace the path below if your redemption page component is located elsewhere
// import RedeemPage from "@/components/RedeemPage";

const NOINDEX_ROUTES = new Set([
  "/signin",
  "/login",
  "/signup",
  "/reset-password",
  "/privacy",
  "/terms",
  "/refund",
  "/contact",
  "/support",
  "/redeem",
]);

function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  );

  useEffect(() => {
    const handlePopState = () => setCurrentRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const shouldNoIndex = NOINDEX_ROUTES.has(currentRoute);
    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement("meta");
      robotsTag.setAttribute("name", "robots");
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute("content", shouldNoIndex ? "noindex, nofollow" : "index, follow");

    const origin = typeof window !== "undefined" ? window.location.origin : "https://scaleflow.site";
    const canonicalHref = currentRoute === "/" ? `${origin}/` : `${origin}${currentRoute}`;
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute("href", canonicalHref);
  }, [currentRoute]);

  const navigateTo = (path: string) => {
    const normalized = normalizePath(path);
    window.history.pushState({}, "", normalized);
    setCurrentRoute(normalized);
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

  // 4. Original Legal Pages
  if (currentRoute === "/privacy") {
    return <Privacy />;
  }
  if (currentRoute === "/terms") {
    return <Terms />;
  }
  if (currentRoute === "/refund") {
    return <Refund />;
  }
  if (currentRoute === "/contact" || currentRoute === "/support") {
    return <Contact />;
  }

  // 5. Redeem Page
  /* 
  if (currentRoute === "/redeem") {
    return <RedeemPage />;
  } 
  */

  // 6. Default Landing Page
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
