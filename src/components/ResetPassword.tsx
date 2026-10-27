import { useState, useEffect } from "react";
import { Loader2, KeyRound, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AuthLayout } from "./AuthLayout";
import { supabase } from "../lib/supabase";

export function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [verifying, setVerifying] = useState(true);

  // التأكد من أن جلسة الاسترجاع تم تفعيلها عبر الرابط القادم من البريد الإلكتروني
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Supabase يقوم تلقائياً بقراءة الـ Hash من الـ URL وتفعيل الجلسة
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        
        // إذا لم توجد جلسة أو لم يكن نوعها recovery، يمكننا التنبيه أو تركها
        // لكن الـ Supabase client يتعامل مع الـ #access_token تلقائياً عند تحميل الصفحة
      } catch (err: any) {
        setErrorMessage("Invalid or expired password reset link.");
      } finally {
        setVerifying(false);
      }
    };

    checkSession();
  }, []);

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      // تحديث كلمة المرور في Supabase
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) throw error;

      setSuccessMessage("Password updated successfully! Redirecting to dashboard...");

      // التوجيه التلقائي إلى الـ Dashboard بعد 2 ثوانٍ
      setTimeout(() => {
        window.location.href = "https://roasify-pulse.vercel.app/";
      }, 2000);
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  if (verifying) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mb-4" />
          <p className="text-sm text-slate-400">Verifying reset link...</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">
          Set New Password
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Enter your new password below to secure your account.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400 text-center">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-sm text-emerald-400 text-center flex items-center justify-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handlePasswordUpdate} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-slate-300">
            New Password
          </Label>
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

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-300">
            Confirm New Password
          </Label>
          <Input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-600 focus:border-blue-500/50 focus-visible:ring-blue-500/20"
          />
        </div>

        <Button
          type="submit"
          disabled={loading || !!successMessage}
          className="group mt-2 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500"
          style={{ boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <KeyRound className="mr-2 h-4 w-4" />
          )}
          Update Password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Remembered your password?{" "}
        <a href="/login" className="font-semibold text-blue-400 hover:text-blue-300">
          Sign in
        </a>
      </p>
    </AuthLayout>
  );
}
