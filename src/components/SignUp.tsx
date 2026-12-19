import { useState, useMemo } from "react";
import { Loader2, UserPlus, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AuthLayout } from "./AuthLayout";
import { supabase } from "../lib/supabase";
import type { CheckoutPlanSelection } from "../App";

const CHECKOUT_STORAGE_KEY = "scaleflow_selected_checkout";
const PLATFORM_ORIGIN = "https://platform.scaleflow.site";

interface SignUpProps {
  selectedPlan?: CheckoutPlanSelection | null;
}

function readStoredPlan(): CheckoutPlanSelection | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CheckoutPlanSelection;
  } catch {
    return null;
  }
}

function buildPostSignupUrl(
  plan: CheckoutPlanSelection | null,
  email: string,
  userId?: string
): string {
  const params = new URLSearchParams();
  if (email) params.set("email", email);
  if (userId) params.set("uid", userId);

  if (plan?.mode === "direct" && plan.priceId) {
    params.set("mode", "direct");
    params.set("priceId", plan.priceId);
    if (plan.planKey) params.set("plan", plan.planKey);
    return `${PLATFORM_ORIGIN}/checkout?${params.toString()}`;
  }

  if (plan?.planKey) params.set("plan", plan.planKey);
  const query = params.toString();
  return query ? `${PLATFORM_ORIGIN}/checkout?${query}` : `${PLATFORM_ORIGIN}/checkout`;
}

export function SignUp({ selectedPlan }: SignUpProps) {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // Professional error state
  const [infoMessage, setInfoMessage] = useState(""); // Email confirmation info state

  const activePlan = useMemo<CheckoutPlanSelection | null>(
    () => selectedPlan ?? readStoredPlan(),
    [selectedPlan]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    try {
      const cleanedEmail = email.trim().toLowerCase();
      const emailRedirectTo = buildPostSignupUrl(activePlan, cleanedEmail);

      const { data, error } = await supabase.auth.signUp({
        email: cleanedEmail,
        password,
        options: {
          data: {
            full_name: name,
            selected_plan: activePlan?.planKey || null,
            selected_price_id: activePlan?.priceId || null,
            checkout_mode: activePlan?.mode || "trial",
          },
          emailRedirectTo,
        },
      });

      if (error) throw error;

      // If email confirmation is enabled and no active session is returned yet
      if (!data.session) {
        setInfoMessage(
          "Account created! Please check your email to confirm your account, then sign in."
        );
        return;
      }

      // Check if the email has a pending invitation in an agency (Scale Plan)
      const { data: pendingInvite, error: inviteError } = await supabase
        .from("agency_members")
        .select("id, agency_owner_id, role")
        .ilike("member_email", cleanedEmail)
        .eq("status", "invited")
        .maybeSingle();

      if (inviteError) {
        console.error("Error checking team invitation:", inviteError);
      }

      if (pendingInvite) {
        if (data.user?.id) {
          const { error: linkError } = await supabase
            .from("agency_members")
            .update({
              member_user_id: data.user.id,
              status: "active",
            })
            .eq("id", pendingInvite.id);

          if (linkError) {
            console.error("Error linking invited member:", linkError);
          }
        }

        if (typeof window !== "undefined") {
          sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
        }
        // Invited member: go straight to the dashboard without a credit card
        window.location.href = `${PLATFORM_ORIGIN}/`;
      } else {
        // Regular new user: go to platform checkout with selected priceId (direct) or trial
        window.location.href = buildPostSignupUrl(activePlan, cleanedEmail, data.user?.id);
      }
    } catch (error: any) {
      // Map message to a clear error when the email is already registered
      if (error?.message?.includes("already registered")) {
        setErrorMessage(
          "This email is already associated with an account. Please sign in instead."
        );
      } else {
        setErrorMessage(error?.message || "Failed to sign up");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      const cleanedEmail = email.trim().toLowerCase();
      const redirectTo = buildPostSignupUrl(activePlan, cleanedEmail);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
        },
      });

      if (error) throw error;
    } catch (error: any) {
      setErrorMessage(error?.message || "Failed to sign in with Google");
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {activePlan?.mode === "direct" && activePlan.priceId
            ? `Continue to direct checkout (${activePlan.planKey || "selected plan"}).`
            : "Start your 3-day free trial. Credit card required."}
        </p>
      </div>

      {/* Render error banner cleanly */}
      {errorMessage && (
        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 text-center">
          {errorMessage}
        </div>
      )}

      {/* Render info banner when email confirmation is required */}
      {infoMessage && (
        <div className="mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-sm text-emerald-400 text-center">
          {infoMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-slate-300">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus-visible:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-slate-300">
            Work Email
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            required
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus-visible:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-slate-300">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
            required
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus-visible:ring-blue-500/20"
          />
        </div>

        <div className="mt-4 space-y-3 rounded-lg border border-white/5 bg-slate-950/40 p-4">
          {[
            "Unlimited Meta Ad Accounts & Client Stores",
            "Automated Scale, Optimize, & Kill Verdicts",
            "Real-Time Budget Bleed Protection",
          ].map((feature) => (
            <div key={feature} className="flex items-center gap-2">
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                <Check className="h-2.5 w-2.5 text-blue-300" />
              </div>
              <span className="text-xs font-medium text-slate-300">{feature}</span>
            </div>
          ))}
        </div>

        <Button
          type="submit"
          disabled={loading || googleLoading}
          className="group mt-2 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
          style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <UserPlus className="mr-2 h-4 w-4" />
          )}
          Create Account
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-slate-950 px-2 text-slate-400">Or continue with</span>
        </div>
      </div>

      <Button
        type="button"
        disabled={loading || googleLoading}
        onClick={handleGoogleSignIn}
        variant="outline"
        className="w-full border-white/10 bg-slate-900 text-white hover:bg-slate-800"
      >
        {googleLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
        )}
        Continue with Google
      </Button>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <a href="/login" className="font-semibold text-blue-400 hover:text-blue-300">
          Sign in
        </a>
      </p>
    </AuthLayout>
  );
}
