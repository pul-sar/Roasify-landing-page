import { useState } from "react";
import { Loader2, UserPlus, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AuthLayout } from "./AuthLayout";
import { supabase } from "../lib/supabase"; // ربطنا Supabase هنا عود تاني

export function SignUp() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (error) throw error;

      alert("Account created successfully! You can now sign in.");
      window.location.href = "/login"; // Wla l-dashboard 3la 7sab wach bghiti confirmation wla la
    } catch (error: any) {
      alert(error.message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Start your 7-day free trial. No credit card required.
        </p>
      </div>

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
          disabled={loading}
          className="group mt-2 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
          style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <UserPlus className="mr-2 h-4 w-4" />
          )}
          Start 7-Day Free Trial
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <a href="/login" className="font-semibold text-blue-400 hover:text-blue-300">
          Sign in
        </a>
      </p>
    </AuthLayout>
  );
}
