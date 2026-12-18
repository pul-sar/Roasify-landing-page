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

export interface CheckoutPlanSelection {
  planKey?: "starter" | "pro" | "scale";
  priceId?: string;
  mode?: "direct" | "trial";
}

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
  const [selectedPlan, setSelectedPlan] = useState<CheckoutPlanSelection | null>(null);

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

    const pageTitle =
      currentRoute === "/"
        ? "ScaleFlow — AI Facebook Ads Profit Tracker, COGS & ROAS Analytics Software"
        : `${currentRoute.replace("/", "").replace(/-/g, " ").toUpperCase()} | ScaleFlow`;
    document.title = pageTitle;

    const metaDescriptionContent =
      "Stop scaling losing Facebook Ads. ScaleFlow calculates true net margin after COGS, detects ad creative fatigue, and gives instant AI SCALE, OPTIMIZE, or KILL verdicts.";
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.setAttribute("name", "description");
      document.head.appendChild(descTag);
    }
    descTag.setAttribute("content", metaDescriptionContent);

    const existingScript = document.getElementById("scaleflow-jsonld");
    if (currentRoute === "/") {
      const schemaData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            "name": "ScaleFlow",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "url": "https://scaleflow.site/",
            "description": metaDescriptionContent,
            "offers": {
              "@type": "AggregateOffer",
              "lowPrice": "59",
              "highPrice": "249",
              "priceCurrency": "USD",
              "offerCount": "3",
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "142",
            },
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How does ScaleFlow calculate true net margin?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "ScaleFlow combines your Facebook Ads spend with product COGS, shipping costs, and fees to calculate actual bottom-line net profit per campaign, not surface-level Meta ROAS.",
                },
              },
              {
                "@type": "Question",
                "name": "How does AI Budget Bleed Protection work?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "ScaleFlow continuously monitors CPA, Break-even ROAS, and creative fatigue signals to alert you before unprofitable ad sets drain your budget.",
                },
              },
            ],
          },
        ],
      };

      let scriptTag = existingScript;
      if (!scriptTag) {
        scriptTag = document.createElement("script");
        scriptTag.id = "scaleflow-jsonld";
        scriptTag.setAttribute("type", "application/ld+json");
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schemaData);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [currentRoute]);

  const navigateTo = (path: string) => {
    const normalized = normalizePath(path);
    window.history.pushState({}, "", normalized);
    setCurrentRoute(normalized);
  };

  const handleSelectPlan = (plan: CheckoutPlanSelection) => {
    setSelectedPlan(plan);
    if (typeof window !== "undefined" && plan.priceId) {
      sessionStorage.setItem("scaleflow_selected_checkout", JSON.stringify(plan));
    }
    navigateTo("/signup");
  };

  // 1. Sign In Page
  if (currentRoute === "/signin" || currentRoute === "/login") {
    return <SignIn />;
  }

  // 2. Sign Up Page
  if (currentRoute === "/signup") {
    return <SignUp selectedPlan={selectedPlan} />;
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

  // 5. Default Landing Page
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
        onOpenSignUp={() => {
          setSelectedPlan(null);
          navigateTo("/signup");
        }}
      />

      <main className="relative z-10">
        <Hero onSelectPlan={handleSelectPlan} />
      </main>
    </div>
  );
}
