export default function AppSumoPrivacy() {
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.history.pushState({}, "", path);
    window.dispatchEvent(new Event("popstate"));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy - AppSumo Lifetime Partner</h1>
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
        ScaleFlow is an AI-powered web application designed to help media buyers and performance marketers analyze Facebook Ads campaign data, evaluate net profit margins, identify budget bleed, and generate actionable financial verdicts.
      </p>
      <p className="text-slate-300 text-sm mb-3">
        This Privacy Policy explains what information we collect, how we process and protect it, and your rights regarding your personal data when using ScaleFlow under our AppSumo Lifetime Deal offering.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        By creating an account, redeeming an AppSumo license key, or using ScaleFlow, you acknowledge that you have read and understood this Privacy Policy.
      </p>

      {/* 2. Information We Collect */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Information We Collect</h2>
      <p className="text-slate-300 text-sm mb-4">
        Depending on your interactions with ScaleFlow, we collect the following categories of information.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.1 Account Information</h3>
      <p className="text-slate-300 text-sm mb-2">
        When you create an account to activate your AppSumo license, we collect information such as:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Email address</li>
        <li>Password (encrypted and managed securely)</li>
        <li>Authentication identifiers required to maintain your active account session</li>
      </ul>
      <p className="text-slate-300 text-sm mb-4">
        If you sign in using Google OAuth, authentication details are handled securely according to your Google permissions.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.2 AppSumo License & Redemption Information</h3>
      <p className="text-slate-300 text-sm mb-2">
        When activating your lifetime access, we verify and store details regarding your AppSumo purchase, including:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Submitted AppSumo license key (e.g., AS-XXXX-YYYY-ZZZZ)</li>
        <li>Assigned Tier Plan level (Tier 1, Tier 2, or Tier 3)</li>
        <li>Redemption status and activation timestamp</li>
      </ul>
      <p className="text-slate-300 text-sm mb-4">
        Financial transactions and payment processing for AppSumo deals are conducted exclusively on AppSumo&apos;s platform. ScaleFlow does not collect or store credit card details or payment billing information.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.3 Facebook Ads Campaign Data</h3>
      <p className="text-slate-300 text-sm mb-2">
        You may upload Facebook Ads CSV exports or paste campaign data into ScaleFlow for AI profitability auditing.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        This data may contain metrics such as spend, impressions, clicks, purchases, ROAS, CPA, and custom product COGS figures.
      </p>
      <p className="text-slate-300 text-sm mb-4 font-semibold text-blue-300">
        🔒 Local Browser Processing: All uploaded campaign CSV data is processed locally within your client browser session. ScaleFlow does not transmit or permanently store your raw ad export files on external servers for analysis.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.4 Technical & Usage Data</h3>
      <p className="text-slate-300 text-sm mb-6">
        Basic technical information (such as browser type, basic device information, and security logs) may be processed strictly for system security, anti-fraud checks, and preventing code redemption abuse.
      </p>

      {/* 3. Account Registration and Authentication */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Account Registration and Authentication</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow utilizes Supabase Authentication to manage user registration, password encryption, and secure sign-ins.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Authentication details are stored separately from local campaign audit data to preserve privacy and session security.
      </p>

      {/* 4. How We Use Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. How We Use Information</h2>
      <p className="text-slate-300 text-sm mb-2">
        We use collected information solely to:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-1">
        <li>Create and maintain your lifetime user profile.</li>
        <li>Verify and bind AppSumo license keys to appropriate tier limits.</li>
        <li>Provide access to feature suites (e.g., Creative Fatigue Predictor, PDF Export Reports).</li>
        <li>Deliver customer support regarding account access or license queries.</li>
        <li>Ensure system security and prevent unauthorized license key resale or sharing.</li>
      </ul>

      {/* 5. Cookies and Similar Technologies */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. Cookies and Similar Technologies</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow uses essential cookies and browser storage strictly required for keeping you signed in and preserving user interface preferences. We do not sell tracking cookies to third-party ad networks.
      </p>

      {/* 6. Data Processing, Storage, and Retention */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Data Processing, Storage, and Retention</h2>
      <p className="text-slate-300 text-sm mb-3">
        Account credentials and tier access records are retained for the duration of your active AppSumo lifetime account to ensure continuous service availability.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Ad export data remains inside your browser environment and is cleared upon ending your session or resetting the application dashboard.
      </p>

      {/* 7. Third-Party Service Providers */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. Third-Party Service Providers</h2>
      <p className="text-slate-300 text-sm mb-2">
        We integrate with select infrastructure providers to operate ScaleFlow:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-1">
        <li><strong className="text-white">Supabase:</strong> Cloud database & authentication infrastructure.</li>
        <li><strong className="text-white">Google OAuth:</strong> Optional single sign-in integration.</li>
        <li><strong className="text-white">AppSumo:</strong> Official lifetime distribution partner for code validation.</li>
        <li><strong className="text-white">Vercel:</strong> Web application hosting and CDN infrastructure.</li>
      </ul>

      {/* 8. Data Security */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. Data Security</h2>
      <p className="text-slate-300 text-sm mb-6">
        We implement industry-standard encryption protocols (HTTPS, SSL, database row-level security) to protect account data against unauthorized access or breaches.
      </p>

      {/* 9. Data Sharing and Disclosure */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. Data Sharing and Disclosure</h2>
      <p className="text-slate-300 text-sm mb-6">
        We do not sell, rent, or trade your personal data to third parties. Information is only disclosed if required by law or to protect legal company rights under EPRENEUR LTD.
      </p>

      {/* 10. Your Privacy Rights */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Your Privacy Rights</h2>
      <p className="text-slate-300 text-sm mb-3">
        Subject to applicable UK GDPR and data protection laws, you have the right to request access to your account profile, request corrections, or request total account deletion.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        To exercise any data rights, please email us directly at <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a>.
      </p>

      {/* 11. Children's Privacy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">11. Children&apos;s Privacy</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow is designed strictly for business professionals and media buyers aged 18 and older. We do not knowingly collect data from minors.
      </p>

      {/* 12. International Data Processing */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">12. International Data Processing</h2>
      <p className="text-slate-300 text-sm mb-6">
        Account records managed by EPRENEUR LTD may be processed on secure cloud servers complying with international standard data protection clauses.
      </p>

      {/* 13. Changes to This Privacy Policy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">13. Changes to This Privacy Policy</h2>
      <p className="text-slate-300 text-sm mb-6">
        We reserve the right to update this policy as feature updates occur. Revised terms will reflect an updated timestamp at the top of this document.
      </p>

      {/* 14. Contact Us */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">14. Contact Us</h2>
      <p className="text-slate-300 text-sm mb-3">
        If you have questions regarding this Privacy Policy or AppSumo lifetime data management, reach out to us:
      </p>
      <div className="my-3 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Support Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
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
