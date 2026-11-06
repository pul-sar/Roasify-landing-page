import { Link } from "react-router-dom";

export default function AppSumoRefund() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Refund & Policy - AppSumo Lifetime Deal</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: November 2026</p>

      <p className="text-slate-300 text-sm mb-6">
        This Refund Policy applies to all AppSumo Lifetime Deal license purchases for ScaleFlow (&ldquo;ScaleFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), operated by EPRENEUR LTD. By redeeming an AppSumo license key or using our service, you agree to the terms outlined below, subject to applicable law and AppSumo marketplace policies.
      </p>

      {/* 1. AppSumo 60-Day Money-Back Guarantee */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. AppSumo 60-Day Money-Back Guarantee</h2>
      <p className="text-slate-300 text-sm mb-2">
        All ScaleFlow Lifetime Deal licenses purchased through AppSumo are backed by AppSumo&apos;s standard 60-day money-back guarantee.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        During the first 60 days from your initial purchase date on AppSumo, you are eligible to request a 100% full refund for any reason directly through your AppSumo customer account dashboard.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Once a refund is processed and issued by AppSumo, your corresponding ScaleFlow account access, active tier limits, and license activation key will be automatically revoked.
      </p>

      {/* 2. Lifetime Deal vs. Recurring Subscriptions */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Lifetime Deal vs. Recurring Subscriptions</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow AppSumo packages are one-time lifetime purchases. They do not involve recurring monthly or annual subscription billing cycles.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        Because there are no recurring monthly subscription charges, you will not be billed automatically after purchase.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your lifetime access remains active for the operational lifetime of the ScaleFlow product, subject to compliance with our Terms of Service.
      </p>

      {/* 3. How Refunds Are Processed */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. How Refunds Are Processed</h2>
      <p className="text-slate-300 text-sm mb-2">
        All payment processing, invoicing, and money transactions for AppSumo deals are managed directly by AppSumo.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        To initiate a refund within the 60-day period, please log in to your AppSumo customer account, navigate to your purchases, and select the refund option for ScaleFlow.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        ScaleFlow support does not directly handle cash transactions or process payment card returns for orders made on AppSumo.
      </p>

      {/* 4. Requests After the 60-Day Refund Window */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. Requests After the 60-Day Refund Window</h2>
      <p className="text-slate-300 text-sm mb-2">
        As a general policy, refund requests submitted after the expiration of AppSumo&apos;s 60-day money-back guarantee period are not eligible for a return or credit, except where required by applicable mandatory law.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        The fact that an account or features were unused after the 60-day window does not grant eligibility for a late refund.
      </p>

      {/* 5. Circumstances for Support Review */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. Circumstances for Technical Support Review</h2>
      <p className="text-slate-300 text-sm mb-3">
        If you experience technical issues before requesting a refund, you may contact our support team at <strong className="text-white"><a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></strong> for assistance with:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-2">
        <li><strong className="text-white">License Key Activation:</strong> Problems redeeming or assigning your AppSumo code to your account.</li>
        <li><strong className="text-white">Tier Tier Allocation:</strong> Incorrect account limits (Tier 1, Tier 2, Tier 3) after code validation.</li>
        <li><strong className="text-white">Significant Technical Issues:</strong> Core browser analysis errors or platform bug reports.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        While our support team can help resolve technical issues, formal refund requests must still be processed through your AppSumo account.
      </p>

      {/* 6. Situations That Do Not Automatically Qualify */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Situations That Do Not Qualify Outside the Window</h2>
      <p className="text-slate-300 text-sm mb-3">
        Outside AppSumo&apos;s 60-day window, refunds are not provided in the following situations:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-2">
        <li>You purchased a code but did not redeem or use ScaleFlow.</li>
        <li>You no longer require Facebook Ads campaign analysis.</li>
        <li>You did not achieve a particular advertising ROAS, profit result, or business performance outcome.</li>
        <li>Your account was suspended due to unauthorized credential sharing or Terms of Service violations.</li>
      </ul>

      {/* 7. Consumer Rights and Applicable Law */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. Consumer Rights and Applicable Law</h2>
      <p className="text-slate-300 text-sm mb-2">
        Nothing in this policy excludes, restricts, or overrides any mandatory consumer right or statutory protection that cannot lawfully be excluded under applicable consumer protection law.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Where applicable law grants you mandatory refund rights, those rights will apply over conflicting provisions in this document.
      </p>

      {/* 8. Legal and Support Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. Legal & Support Contact</h2>
      <div className="my-4 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company Name:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Company Registration Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
      </div>
      <p className="text-slate-300 text-sm mb-8">
        For technical support or assistance with your AppSumo license, email <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a>.
      </p>

      {/* Back to AppSumo Offer Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <Link to="/appsumo" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to AppSumo Offer</Link>
      </div>
    </div>
  );
}

