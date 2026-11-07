export default function AppSumoTerms() {
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.history.pushState({}, "", path);
    window.dispatchEvent(new Event("popstate"));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Terms of Service - AppSumo Lifetime Deal</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: October 28, 2026</p>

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
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the ScaleFlow website, web application, and related lifetime features obtained via AppSumo (collectively, the &ldquo;Service&rdquo;).
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow is an AI-powered software tool designed to help users analyze Meta advertising campaign data, evaluate performance, identify issues, and generate financial verdicts.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        By redeeming your AppSumo license key, creating an account, or using the Service, you agree to these Terms. If you do not agree, you must not access or use the Service.
      </p>

      {/* 2. Eligibility and Account Registration */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Eligibility and Account Registration</h2>
      <p className="text-slate-300 text-sm mb-3">
        You must be at least 18 years old and legally capable of entering into a binding agreement to use ScaleFlow.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        To activate your lifetime license, you must create an account using your email address, password, and a valid AppSumo license key.
      </p>
      <p className="text-slate-300 text-sm mb-2">You agree to:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Provide accurate and up-to-date registration information.</li>
        <li>Keep your login credentials confidential.</li>
        <li>Maintain the security of your account.</li>
        <li>Notify us promptly if you suspect unauthorized access to your account.</li>
        <li>Accept responsibility for activity conducted through your account.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        You must not provide false registration information or use the Service for fraudulent or unlawful purposes.
      </p>

      {/* 3. Individual Account and Account Sharing */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Individual Account and Account Sharing</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow AppSumo licenses are intended for individual users or designated tiers as specified by your purchase. Each license permits access to the Service through a single user profile.
      </p>
      <p className="text-slate-300 text-sm mb-2">Unless we expressly authorize otherwise in writing, you must not:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Share your login credentials with other people.</li>
        <li>Allow unauthorized third parties to use your account.</li>
        <li>Resell, sublicense, or transfer your account or license key to another person.</li>
        <li>Circumvent account access restrictions or tier limits.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        We may restrict or suspend accounts involved in unauthorized sharing or key abuse, subject to applicable law.
      </p>

      {/* 4. Description of the Service */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. Description of the Service</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow provides tools for analyzing user-provided Meta advertising campaign data via high-speed CSV exports.
      </p>
      <p className="text-slate-300 text-sm mb-2">Depending on your active AppSumo tier, the Service may calculate or display metrics such as:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>True net profit and net margin.</li>
        <li>Break-even ROAS and MAAC targets.</li>
        <li>AI Budget Bleed Protection and Creative Fatigue Analysis.</li>
        <li>Campaign performance classifications and automated verdicts (Scale, Optimize, Kill).</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        The Service is intended to support advertising analysis and decision-making. It does not independently manage live ad campaigns or make modifications on external advertising platforms.
      </p>

      {/* 5. User-Provided Campaign Data */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. User-Provided Campaign Data</h2>
      <p className="text-slate-300 text-sm mb-3">
        You are responsible for the data you provide to ScaleFlow and for ensuring that you have the necessary rights and permissions.
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow processes supported campaign data locally within your browser using the application&apos;s built-in analysis logic.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your submitted campaign data is processed locally in your browser and is not uploaded to ScaleFlow servers or transmitted to external services for analysis.
      </p>

      {/* 6. Analytical Results and No Guarantee of Performance */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Analytical Results and No Guarantee of Performance</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow analyzes user-provided data to provide insights and recommendations. It is a decision-support tool and does not guarantee specific results, profits, or improvements in campaign performance.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        You remain responsible for evaluating the analysis and making your own advertising and business decisions.
      </p>

      {/* 7. No Affiliation with Meta or AppSumo */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. Independent Service</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow is an independent software service, not officially affiliated with Meta Platforms, Inc. AppSumo acts as our official lifetime distribution and partnership platform.
      </p>

      {/* 8. AppSumo Lifetime License & Access */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. AppSumo Lifetime License & Access</h2>
      <p className="text-slate-300 text-sm mb-3">
        Purchasing through AppSumo grants you perpetual lifetime access to ScaleFlow according to the features of your purchased tier plan.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Each license key can be redeemed once per account. Lifetime access refers to the operational lifetime of the ScaleFlow product roadmap.
      </p>

      {/* 9. Pricing and Tier Plans */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. Tier Plans and Features</h2>
      <p className="text-slate-300 text-sm mb-2">ScaleFlow offers lifetime tiers via AppSumo (Tier 1, Tier 2, and Tier 3), granting specific account limits, data history lengths, and feature sets as described on the deal page.</p>
      <p className="text-slate-300 text-sm mb-6">
        No recurring subscription fees apply to lifetime license holders.
      </p>

      {/* 10. Billing and Transactions */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Billing and Transactions</h2>
      <p className="text-slate-300 text-sm mb-6">
        All initial checkout and payment transactions are processed securely through AppSumo as the merchant of record.
      </p>

      {/* 11. Account Termination */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">11. Account Termination</h2>
      <p className="text-slate-300 text-sm mb-6">
        You may discontinue your use of ScaleFlow or request account deletion at any time by contacting our support team.
      </p>

      {/* 12. Refunds */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">12. Refunds</h2>
      <p className="text-slate-300 text-sm mb-6">
        All lifetime purchases are covered by AppSumo&apos;s standard 60-day money-back guarantee. Refund requests must be requested directly through AppSumo within 60 days of purchase.
      </p>

      {/* 13. Acceptable Use */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">13. Acceptable Use</h2>
      <p className="text-slate-300 text-sm mb-6">
        You agree to use ScaleFlow only for lawful purposes. Reverse engineering, code extraction, unauthorized account sharing, or infrastructure abuse is strictly prohibited.
      </p>

      {/* 14. Intellectual Property */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">14. Intellectual Property</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow and its underlying software, design, and branding are owned by EPRENEUR LTD and protected by applicable intellectual property laws.
      </p>

      {/* 15. Third-Party Services */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">15. Third-Party Services</h2>
      <p className="text-slate-300 text-sm mb-6">
        We rely on trusted third-party providers (such as Supabase, Google OAuth, and Vercel) for authentication, hosting, and secure infrastructure.
      </p>

      {/* 16. Availability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">16. Availability and Changes</h2>
      <p className="text-slate-300 text-sm mb-6">
        We aim to keep the Service available continuously, though occasional maintenance or updates may result in brief service interruptions.
      </p>

      {/* 17. Disclaimer of Warranties */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">17. Disclaimer of Warranties</h2>
      <p className="text-slate-300 text-sm mb-6">
        To the maximum extent permitted by law, ScaleFlow is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind.
      </p>

      {/* 18. Limitation of Liability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">18. Limitation of Liability</h2>
      <p className="text-slate-300 text-sm mb-6">
        EPRENEUR LTD will not be liable for indirect, incidental, or consequential damages, or loss of profits arising from your use of the Service.
      </p>

      {/* 19. Suspension */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">19. Suspension and Termination</h2>
      <p className="text-slate-300 text-sm mb-6">
        We may suspend access if an account violates these Terms or engages in malicious or fraudulent activities.
      </p>

      {/* 20. Privacy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">20. Privacy</h2>
      <p className="text-slate-300 text-sm mb-6">
        Your use of ScaleFlow is also governed by our Privacy Policy. Please review it for details on data handling.
      </p>

      {/* 21. Changes to Terms */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">21. Changes to These Terms</h2>
      <p className="text-slate-300 text-sm mb-6">
        We may update these Terms from time to time. Continued use of the Service constitutes acceptance of the revised conditions.
      </p>

      {/* 22. Governing Law */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">22. Governing Law and Disputes</h2>
      <p className="text-slate-300 text-sm mb-6">
        These Terms are subject to the laws applicable to EPRENEUR LTD in the United Kingdom.
      </p>

      {/* 23. Severability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">23. Severability</h2>
      <p className="text-slate-300 text-sm mb-6">
        If any provision is found invalid, the remaining provisions will remain in full effect.
      </p>

      {/* 24. Entire Agreement */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">24. Entire Agreement</h2>
      <p className="text-slate-300 text-sm mb-6">
        These Terms and our Privacy Policy constitute the entire agreement regarding your use of ScaleFlow.
      </p>

      {/* 25. Contact Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">25. Contact Information</h2>
      <p className="text-slate-300 text-sm mb-3">
        If you have questions about these Terms, contact us at:
      </p>
      <div className="my-3 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
      </div>

      {/* Back to AppSumo Offer Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <a 
          href="/appsumo" 
          onClick={(e) => handleNavigation(e, "/appsumo")}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          &larr; Back to AppSumo Offer
        </a>
      </div>
    </div>
  );
}
