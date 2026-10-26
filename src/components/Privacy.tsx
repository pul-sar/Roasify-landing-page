export function Privacy() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-slate-400 mb-8">Last updated: October 2026</p>
      
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. Information We Process</h2>
      <p className="text-slate-300 text-sm mb-4">
        ROASify ("we", "our", or "us") provides ad performance analysis tools for media buyers. Our platform operates using a manual text payload copy-and-paste method. Users manually copy raw ad performance data from their Facebook/Meta Ads Manager and paste it into ROASify for analysis. We do not require direct API access or credentials to your advertising accounts.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Data Protection</h2>
      <p className="text-slate-300 text-sm mb-4">
        Data processed through ROASify is strictly used to render analysis results. We do not sell, share, or monetize your advertising metrics.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Contact Us</h2>
      <p className="text-slate-300 text-sm mb-4">
        If you have questions regarding this Privacy Policy, contact us at: <strong className="text-white">support@roasify.com</strong>
      </p>

      <div className="mt-12 pt-6 border-t border-white/10">
        <a href="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to Home</a>
      </div>
    </div>
  );
}
