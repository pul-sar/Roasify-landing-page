import { Link } from "react-router-dom";

export default function AppSumoTerms() {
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
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the ScaleFlow platform, web application, and lifetime deal features obtained via AppSumo (collectively, the &ldquo;Service&rdquo;).
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow is an AI-powered software tool designed to help users analyze Meta advertising campaign data, evaluate true net profit margins, identify budget bleed, and generate financial verdicts.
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
        To activate your AppSumo lifetime license, you must create an account by providing your email address, setting a secure password, and submitting a valid AppSumo license key.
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
        ScaleFlow AppSumo lifetime licenses are intended for individual users or designated team tiers as specified by your purchased AppSumo tier plan.
      </p>
      <p className="text-slate-300 text-sm mb-2">Unless expressly authorized under your specific tier, you must not:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Share your login credentials with unauthorized individuals.</li>
        <li>Allow outside parties to bypass active seat limits.</li>
        <li>Resell, sublicense, or transfer your lifetime account or license key to another person once redeemed.</li>
        <li>Circumvent account access restrictions or tier limits.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        We reserve the right to restrict or suspend accounts involved in severe abuse, malicious sharing, or fraudulent key redemptions.
      </p>

      {/* 4. Description of the Service */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. Description of the Service</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow provides tools for analyzing user-provided Meta advertising campaign data via high-speed CSV exports.
      </p>
      <p className="text-slate-300 text-sm mb-2">Depending on your AppSumo tier features, the Service may calculate or display metrics such as:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>True net profit and net margin.</li>
        <li>Break-even ROAS and MAAC targets.</li>
        <li>AI Budget Bleed Protection warnings.</li>
        <li>AI Creative Fatigue Analysis scores.</li>
        <li>Automated campaign verdicts (Scale, Optimize, Kill).</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        The Service acts as an analytical decision-support tool and does not manage live ad accounts or execute changes inside advertising networks automatically.
      </p>

      {/* 5. User-Provided Campaign Data */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. User-Provided Campaign Data</h2>
      <p className="text-slate-300 text-sm mb-3">
        You are solely responsible for the data you upload to ScaleFlow and for ensuring you have full rights to analyze such data.
      </p>
      <p className="text-slate-300 text-sm mb-3">
        Campaign data is processed locally within your browser environment using application logic and is not permanently uploaded or stored on external servers for analytical tracking.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        You acknowledge that result accuracy depends heavily on the accuracy and completeness of your supplied CSV export inputs.
      </p>

      {/* 6. Analytical Results and No Guarantee of Performance */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Analytical Results and No Guarantee of Performance</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow provides mathematical insights and AI recommendations based on user inputs. We do not guarantee specific business profits, revenue spikes, or ad performance outcomes.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        You retain sole responsibility for your financial, media buying, and advertising scaling decisions.
      </p>

      {/* 7. No Affiliation with Meta */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. No Affiliation with Meta</h2>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow is an independent software tool and is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc., Facebook, Instagram, or AppSumo Inc. (beyond official partnership collaboration programs).
      </p>

      {/* 8. AppSumo Lifetime Access & License Redemption */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. AppSumo Lifetime Access & License Redemption</h2>
      <p className="text-slate-300 text-sm mb-3">
        Purchasing an AppSumo lifetime deal grants you perpetual access to ScaleFlow according to the terms and feature limits of the specific tier you purchased.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Lifetime access applies to the lifetime of the product roadmap. Each unique license key can only be redeemed once and tied to a single user profile.
      </p>

      {/* 9. Pricing and Plan Tiers */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. AppSumo Plan Tiers</h2>
      <p className="text-slate-300 text-sm mb-2">Features and limits are defined by your active AppSumo tier:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-1">
        <li><strong>Tier 1:</strong> Starter License with core audit features and standard account limits.</li>
        <li><strong>Tier 2:</strong> Pro License with extended history, creative fatigue predictor, and advanced features.</li>
        <li><strong>Tier 3:</strong> Scale License with multi-account scaling, team collaboration capabilities, and VIP privileges.</li>
      </ul>

      {/* 10. Billing and Payments (AppSumo Handled) */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Billing and Transactions</h2>
      <p className="text-slate-300 text-sm mb-6">
        All initial purchases, billing inquiries, and tier upgrades related to the lifetime deal are processed securely through AppSumo in accordance with their checkout guidelines.
      </p>

      {/* 11. Cancellation and Account Closure */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">11. Cancellation and Account Closure</h2>
      <p className="text-slate-300 text-sm mb-6">
        You may discontinue your use or close your account at any time by contacting our support team.
      </p>

      {/* 12. Refunds (AppSumo 60-Day Policy) */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">12. Refunds</h2>
      <p className="text-slate-300 text-sm mb-6">
        All AppSumo purchases are fully backed by AppSumo&apos;s standard 60-day money-back guarantee. Refund requests must be initiated directly through AppSumo within the active 60-day refund window.
      </p>

      {/* 13. Acceptable Use */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">13. Acceptable Use</h2>
      <p className="text-slate-300 text-sm mb-3">
        You agree to use ScaleFlow strictly for lawful professional and business purposes. Reverse engineering, scraping, code extraction, or infrastructure abuse is strictly prohibited.
      </p>

      {/* 14. Intellectual Property */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">14. Intellectual Property</h2>
      <p className="text-slate-300 text-sm mb-6">
        All proprietary software, design architecture, branding, and documentation belong exclusively to EPRENEUR LTD.
      </p>

      {/* 15. Third-Party Services */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">15. Third-Party Services</h2>
      <p className="text-slate-300 text-sm mb-6">
        The platform relies on secure cloud infrastructure and authentication providers (such as Supabase and Google OAuth) to deliver seamless account management.
      </p>

      {/* 16. Availability and Changes */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">16. Availability and Changes</h2>
      <p className="text-slate-300 text-sm mb-6">
        We strive for continuous uptime but do not guarantee uninterrupted access due to routine maintenance or updates.
      </p>

      {/* 17. Disclaimer of Warranties */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">17. Disclaimer of Warranties</h2>
      <p className="text-slate-300 text-sm mb-6">
        The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, express or implied.
      </p>

      {/* 18. Limitation of Liability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">18. Limitation of Liability</h2>
      <p className="text-slate-300 text-sm mb-6">
        To the maximum extent permitted by law, EPRENEUR LTD shall not be held liable for any indirect, incidental, or consequential business losses arising from your use of the platform.
      </p>

      {/* 19. Suspension and Termination */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">19. Suspension and Termination</h2>
      <p className="text-slate-300 text-sm mb-6">
        We reserve the right to suspend accounts that violate our terms, security policies, or engage in fraudulent activities.
      </p>

      {/* 20. Privacy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">20. Privacy</h2>
      <p className="text-slate-300 text-sm mb-6">
        Your privacy is paramount. Please review our Privacy Policy for full details on how account information is handled.
      </p>

      {/* 21. Changes to These Terms */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">21. Changes to These Terms</h2>
      <p className="text-slate-300 text-sm mb-6">
        We may update these terms periodically. Continued use of the platform constitutes acceptance of any modified conditions.
      </p>

      {/* 22. Governing Law */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">22. Governing Law and Disputes</h2>
      <p className="text-slate-300 text-sm mb-6">
        These Terms are governed by the laws of the United Kingdom and applicable regulations for EPRENEUR LTD.
      </p>

      {/* 23. Severability */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">23. Severability</h2>
      <p className="text-slate-300 text-sm mb-6">
        If any clause is found unenforceable, the remainder of these terms shall remain in full force and effect.
      </p>

      {/* 24. Entire Agreement */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">24. Entire Agreement</h2>
      <p className="text-slate-300 text-sm mb-6">
        These Terms constitute the entire agreement between you and EPRENEUR LTD regarding ScaleFlow.
      </p>

      {/* 25. Contact Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">25. Contact Information</h2>
      <p className="text-slate-300 text-sm mb-3">
        For support, questions, or assistance with your AppSumo lifetime account, reach out to us:
      </p>
      <div className="my-3 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Company Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
      </div>

      {/* Back to AppSumo Offer Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <Link to="/appsumo" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to AppSumo Offer</Link>
      </div>
    </div>
  );
}
