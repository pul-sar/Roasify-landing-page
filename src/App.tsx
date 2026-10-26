import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/button";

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
  };

  // 1. صفحة تسجيل الدخول المؤقتة الآمنة
  if (currentRoute === "/signin" || currentRoute === "/login") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-white">
        <h1 className="text-3xl font-bold mb-4">Sign In to ROASify</h1>
        <p className="text-slate-400 mb-6">La page de connexion est en cours de chargement...</p>
        <Button onClick={() => navigateTo("/")}>Back to Home</Button>
      </div>
    );
  }

  // 2. صفحة إنشاء الحساب المؤقتة الآمنة
  if (currentRoute === "/signup") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-white">
        <h1 className="text-3xl font-bold mb-4">Create Account</h1>
        <p className="text-slate-400 mb-6">Commencez votre essai gratuit de 7 jours.</p>
        <Button onClick={() => navigateTo("/")}>Back to Home</Button>
      </div>
    );
  }

  // 3. الصفحة الرئيسية (Landing Page)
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
