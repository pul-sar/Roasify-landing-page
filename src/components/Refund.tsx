export function Refund() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Refund & Cancellation Policy</h1>
      <p className="text-sm text-slate-400 mb-8">Last updated: October 2026</p>
      
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. Refund Eligibility</h2>
      <p className="text-slate-300 text-sm mb-4">
        Refund requests are reviewed within <strong className="text-white">14 days</strong> of purchase under the following conditions:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-4 space-y-2">
        <li><strong className="text-white">Technical Issues:</strong> Unresolved technical bugs or software issues that prevent you from using the application.</li>
        <li><strong className="text-white">Billing Errors:</strong> Incorrect or duplicate charges.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. How to Cancel or Request a Refund</h2>
      <p className="text-slate-300 text-sm mb-4">
        You can cancel your subscription anytime in your account settings. For refund requests, contact us at: <strong className="text-white">support@roasify.com</strong>
      </p>

      <div className="mt-12 pt-6 border-t border-white/10">
        <a href="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to Home</a>
      </div>
    </div>
  );
}
