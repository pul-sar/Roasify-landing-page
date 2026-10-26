import { useState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AuthLayout } from "./AuthLayout";
import { supabase } from "../lib/supabase";

export function SignIn() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Redirects user straight to your separate Vercel dashboard application upon successful login
      window.location.href = "https://roasify-pulse.vercel.app/";
    } catch (error: any) {
      alert(error.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Sign in to access your ROASify dashboard
        </p>
      </div>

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

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-sm font-medium text-slate-300">
              Password
            </Label>
            <a href="#" className="text-xs font-medium text-blue-400 hover:text-blue-300">
              Forgot password?
            </a>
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

        <Button
          type="submit"
          disabled={loading}
          className="group mt-2 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
          style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <LogIn className="mr-2 h-4 w-4" />
          )}
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Don't have an account?{" "}
        <a href="/signup" className="font-semibold text-blue-400 hover:text-blue-300">
          Start your free trial
        </a>
      </p>
    </AuthLayout>
  );
}
