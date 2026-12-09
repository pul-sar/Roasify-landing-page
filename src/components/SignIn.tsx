import { useState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AuthLayout } from "./AuthLayout";
import { supabase } from "../lib/supabase";

export function SignIn() {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const cleanedEmail = email.trim().toLowerCase();

      if (resetMode) {
        // Send password recovery instructions to the landing page reset route
        const { error } = await supabase.auth.resetPasswordForEmail(cleanedEmail, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSuccessMessage("Password reset instructions have been sent to your email.");
      } else {
        // Standard email/password sign in
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanedEmail,
          password,
        });

        if (error) throw error;

        // Link any pending agency invitation for this signed-in user
        if (data.user?.id) {
          const { error: inviteUpdateError } = await supabase
            .from("agency_members")
            .update({
              member_user_id: data.user.id,
              status: "active",
            })
            .ilike("member_email", cleanedEmail)
            .eq("status", "invited");

          if (inviteUpdateError) {
            console.error("Error activating team invitation:", inviteUpdateError);
          }
        }

        // Redirect to the dashboard on the platform subdomain
        window.location.href = "https://platform.scaleflow.site/";
      }
    } catch (error: any) {
      if (error?.message?.includes("Invalid login credentials")) {
        setErrorMessage("Invalid email or password. Please try again.");
      } else {
        setErrorMessage(error?.message || "An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: "https://platform.scaleflow.site/",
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
          {resetMode ? "Reset Password" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {resetMode
            ? "Enter your email to receive recovery instructions"
            : "Sign in to access your ROASify dashboard"}
        </p>
      </div>

      {/* Professional error banner */}
      {errorMessage && (
        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400">
          {errorMessage}
        </div>
      )}

      {/* Success banner (used for password reset) */}
      {successMessage && (
        <div className="mb-4 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-center text-sm text-emerald-400">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-slate-300">
            Email Address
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

        {!resetMode && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-medium text-slate-300">
                Password
              </Label>
              <button
                type="button"
                onClick={() => {
                  setResetMode(true);
                  setErrorMessage("");
                  setSuccessMessage("");
                }}
                className="cursor-pointer border-none bg-transparent p-0 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                Forgot password?
              </button>
            </div>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus-visible:ring-blue-500/20"
            />
          </div>
        )}

        <Button
          type="submit"
          disabled={loading || googleLoading}
          className="group mt-2 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
          style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <LogIn className="mr-2 h-4 w-4" />
          )}
          {resetMode ? "Send Reset Instructions" : "Sign In"}
        </Button>

        {resetMode && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setResetMode(false);
                setErrorMessage("");
                setSuccessMessage("");
              }}
              className="cursor-pointer border-none bg-transparent text-xs text-slate-400 hover:text-white"
            >
              Back to Sign In
            </button>
          </div>
        )}
      </form>

      {!resetMode && (
        <>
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
        </>
      )}

      <p className="mt-6 text-center text-sm text-slate-400">
        Don't have an account?{" "}
        <a href="/signup" className="font-semibold text-blue-400 hover:text-blue-300">
          Start your free trial
        </a>
      </p>
    </AuthLayout>
  );
}
