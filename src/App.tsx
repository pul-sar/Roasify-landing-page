import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient"; // Make sure path matches your setup
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SignIn } from "@/components/SignIn";
import { SignUp } from "@/components/SignUp";
import { ResetPassword } from "@/components/ResetPassword";
import { Privacy } from "@/components/Privacy";
import { Terms } from "@/components/Terms";
import { Refund } from "@/components/Refund";
import { Contact } from "@/components/Contact";
import { Dashboard } from "@/components/Dashboard"; // Main SaaS app view

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [session, setSession] = useState<any>(null);
  const [planTier, setPlanTier] = useState<"basic" | "pro">("basic");
  const [loading, setLoading] = useState(true);

  // 1. Listen for Auth Changes & Check Session
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchUserProfile(session.user.id);
      else setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchUserProfile(session.user.id);
      else setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch plan_tier from Supabase 'profiles'
  const fetchUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("plan_tier")
        .eq("id", userId)
        .single();

      if (data && !error) {
        setPlanTier(data.plan_tier || "basic");
      }
    } catch (err) {
      console.error("Error fetching plan_tier:", err);
    } finally {
      setLoading(false);
    }
  };

  // 3. Routing Handler
  useEffect(() => {
    const handlePopState = () => setCurrentRoute(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentRoute(path);
  };

  // Render Loading Spinner if checking session
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  // 4. Authenticated Dashboard Route
  if (session && (currentRoute === "/dashboard" || currentRoute === "/app")) {
    return <Dashboard user={session.user} planTier={planTier} />;
  }

  // 5. Auth Pages
  if (currentRoute === "/signin" || currentRoute === "/login") {
    return <SignIn onSuccess={() => navigateTo("/dashboard")} />;
  }

  if (currentRoute === "/signup") {
    return <SignUp onSuccess={() => navigateTo("/dashboard")} />;
  }

  if (currentRoute === "/reset-password") {
    return <ResetPassword />;
  }

  // 6. Legal Pages
  if (currentRoute === "/privacy") return <Privacy />;
  if (currentRoute === "/terms") return <Terms />;
  if (currentRoute === "/refund") return <Refund />;
  if (currentRoute === "/contact" || currentRoute === "/support") return <Contact />;

  // 7. Default Public Landing Page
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
