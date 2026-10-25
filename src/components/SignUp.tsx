import { SignUp as ClerkSignUp } from "@clerk/clerk-react";
import { AuthLayout } from "@/components/AuthLayout";
import { ArrowLeft } from "lucide-react";

interface SignUpProps {
  onBack?: () => void;
}

export function SignUp({ onBack }: SignUpProps) {
  return (
    <AuthLayout>
      {onBack && (
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </button>
      )}
      <div className="flex justify-center">
        <ClerkSignUp 
          forceRedirectUrl="https://roasify-pulse.vercel.app/"
          signInUrl="/signin"
        />
      </div>
    </AuthLayout>
  );
}
