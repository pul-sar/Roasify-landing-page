export function Terms() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-sm text-slate-400 mb-8">Last updated: October 2026</p>
      
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. Acceptance of Terms</h2>
      <p className="text-slate-300 text-sm mb-4">
        By accessing or using ROASify at roasify.com, you agree to be bound by these Terms of Service.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Pricing & Subscriptions</h2>
      <p className="text-slate-300 text-sm mb-4">
        ROASify offers subscription plans ($99/month) with instant access. Billing and payment processing are handled securely by our Merchant of Record, Lemon Squeezy.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Contact</h2>
      <p className="text-slate-300 text-sm mb-4">
        For any inquiries, contact us at: <strong className="text-white">support@roasify.com</strong>
      </p>

      <div className="mt-12 pt-6 border-t border-white/10">
        <a href="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to Home</a>
      </div>
    </div>
  );
}
