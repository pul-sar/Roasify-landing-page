import { Link } from "react-router-dom";

export default function AppSumoTerms() {
  return (
    <div className="min-h-screen bg-[#030712] text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Terms of Service - AppSumo Lifetime Deal</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: November 2026</p>

      {/* 1. Introduction */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. Introduction</h2>
      <p className="text-slate-300 text-sm mb-3">
        Welcome to ScaleFlow (&ldquo;ScaleFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), operated by EPRENEUR LTD, a company registered in the United Kingdom.
      </p>
      
      <div className="my-4 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p className="font-semibold text-white mb-2">Company Information</p>
        <p><strong className="text-slate-200">Company Name:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Company Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Contact Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
      </div>

      <p className="text-slate-300 text-sm mb-3">
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the ScaleFlow website, web application, and related features acquired via the AppSumo Lifetime Deal (collectively, the &ldquo;Service&rdquo;).
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow is a software tool designed to help users analyze Meta advertising campaign data, evaluate advertising performance, identify potential issues, and generate insights and recommendations.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        By redeeming an AppSumo license key, creating an account, or using the Service, you agree to these Terms. If you do not agree, you must not access or use the Service.
      </p>

      {/* 2. Eligibility and Account Registration */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Eligibility and Account Registration</h2>
      <p className="text-slate-300 text-sm mb-3">
        You must be at least 18 years old and legally capable of entering into a binding agreement to use ScaleFlow.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        To access certain features, you must redeem your AppSumo license key and create an account using an available registration method, which may include email and password or Google sign-in.
      </p>
      <p className="text-slate-300 text-sm mb-2">You agree to:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Provide accurate and up-to-date registration information.</li>
        <li>Keep your login credentials confidential.</li>
        <li>Maintain the security of your account.</li>
        <li>Notify us promptly if you suspect unauthorized access to your account.</li>
        <li>Accept responsibility for activity conducted through your account, except where applicable law provides otherwise.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        You must not provide false registration information or use the Service for fraudulent or unlawful purposes.
      </p>

      {/* 3. Individual Account and Account Sharing */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Account Usage & Tier Limits</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow AppSumo licenses are intended for users based on your purchased Tier (Tier 1, Tier 2, or Tier 3).
      </p>
      <p className="text-slate-300 text-sm mb-2">Unless we expressly authorize otherwise in writing, you must not:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Share your login credentials outside your permitted account limits.</li>
        <li>Resell, sublicense, or transfer your AppSumo license key or account to unauthorized third parties.</li>
        <li>Circumvent account access restrictions or tier usage limits (such as active ad account caps).</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        We may restrict or suspend accounts involved in unauthorized sharing or tier abuse, subject to applicable law.
      </p>

      {/* 4. AppSumo Lifetime Deal & Licensing */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. AppSumo Lifetime Deal & Licensing</h2>
      <p className="text-slate-300 text-sm mb-3">
        Purchasing an AppSumo license grants you lifetime access to ScaleFlow features corresponding to your specific Tier, subject to these Terms.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Lifetime access refers to the operational lifetime of the ScaleFlow product and service. It does not transfer ownership of the underlying software or intellectual property to you.
      </p>

      {/* 5. User-Provided Campaign Data */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. User-Provided Campaign Data</h2>
      <p className="text-slate-300 text-sm mb-3">
        You are responsible for the data you provide to ScaleFlow and for ensuring that you have the necessary rights, permissions, and legal basis to use that data.
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow processes supported campaign data locally within your browser using the application&apos;s built-in rules, calculations, and analysis logic.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your submitted campaign data is processed in your browser and is not uploaded to ScaleFlow servers or transmitted to external services for analysis.
      </p>

      {/* 6. Analytical Results and No Guarantee of Performance */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Analytical Results and No Guarantee of Performance</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow is a decision-support tool designed to analyze Meta advertising campaign data and provide insights. It does not guarantee specific results, profits, or improvements in campaign performance.
      </p>

      {/* 7. No Affiliation with Meta */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. No Affiliation with Meta</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow is an independent third-party software service not affiliated with, endorsed by, sponsored by, or officially connected with Meta Platforms, Inc., Facebook, Instagram, or their affiliates.
      </p>

      {/* 8. Refunds via AppSumo */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. Refunds (60 Days)</h2>
      <p className="text-slate-300 text-sm mb-6">
        All AppSumo purchases are covered by AppSumo&apos;s standard 60-day money-back guarantee. Refund requests must be processed directly through your AppSumo customer account within the applicable 60-day refund window.
      </p>

      {/* 9. Acceptable Use */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. Acceptable Use</h2>
      <p className="text-slate-300 text-sm mb-6">
        You agree to use ScaleFlow only for lawful purposes and in accordance with these Terms, avoiding any unauthorized code extraction, reverse engineering, or platform abuse.
      </p>

      {/* 10. Limitation of Liability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Limitation of Liability</h2>
      <p className="text-slate-300 text-sm mb-6">
        To the maximum extent permitted by applicable law, ScaleFlow and EPRENEUR LTD will not be liable for indirect, incidental, or consequential damages arising from your use of the Service.
      </p>

      {/* 11. Contact Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">11. Contact Information</h2>
      <p className="text-slate-300 text-sm mb-3">
        If you have questions about these Terms or need assistance with ScaleFlow, contact us at:
      </p>
      <div className="my-3 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Company Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
      </div>

      {/* Back Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <Link to="/appsumo" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to AppSumo Offer</Link>
      </div>
    </div>
  );
}

