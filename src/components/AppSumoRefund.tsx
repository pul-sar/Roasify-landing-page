export default function AppSumoRefund() {
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.history.pushState({}, "", path);
    window.dispatchEvent(new Event("popstate"));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Refund & Cancellation Policy</h1>
      <p className="text-sm text-slate-400 mb-8">Last updated: October 28, 2026</p>

      <p className="text-slate-300 text-sm mb-6">
        This Refund & Cancellation Policy applies to all lifetime deal licenses of ScaleFlow (&ldquo;ScaleFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). By purchasing our service through AppSumo, you agree to the terms outlined below, subject to applicable law and the terms of our distribution partner, AppSumo.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. AppSumo 60-Day Money-Back Guarantee</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow offers a 60-day money-back guarantee for lifetime purchases made through AppSumo. If you are not satisfied with your purchase, you can request a refund directly through AppSumo within 60 days.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        After the 60-day period has passed, all lifetime purchases are final and non-refundable, except where required by applicable law.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Lifetime Access and Account Activation</h2>
      <p className="text-slate-300 text-sm mb-2">
        AppSumo purchases provide lifetime access to ScaleFlow based on the tier and features selected at the time of purchase.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Once your license key is redeemed, you retain access to the service for the lifetime of the product, subject to these terms and acceptable use guidelines.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Cancellation Policy</h2>
      <p className="text-slate-300 text-sm mb-2">
        Because AppSumo purchases are lifetime licenses rather than recurring subscriptions, there are no recurring subscription renewals to cancel.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        If you wish to stop using ScaleFlow or request account deletion, you may contact our support team at <strong className="text-white"><a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></strong>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. General Refund Policy</h2>
      <p className="text-slate-300 text-sm mb-2">
        Outside of the 60-day AppSumo refund window, payments are non-refundable, except where a refund is required by applicable law or approved under the circumstances described below.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Because ScaleFlow provides access to digital software, the fact that you have not used the service does not guarantee eligibility for a refund outside the official guarantee window.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. Circumstances in Which a Refund May Be Considered</h2>
      <p className="text-slate-300 text-sm mb-3">
        You may contact us to request assistance if one of the following circumstances applies:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-2">
        <li><strong className="text-white">Duplicate purchase:</strong> You purchased multiple licenses for the same account by mistake.</li>
        <li><strong className="text-white">Significant technical issue:</strong> A material technical problem on our side prevents you from accessing or using the core features of ScaleFlow, and we are unable to resolve it within a reasonable period after you report it.</li>
        <li><strong className="text-white">Legal entitlement:</strong> A refund is required under applicable consumer protection law or other applicable legal requirements.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        Submitting a request does not guarantee approval outside of AppSumo&apos;s policy. Each request will be reviewed fairly based on the circumstances.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Situations That Do Not Qualify for a Refund</h2>
      <p className="text-slate-300 text-sm mb-3">
        A refund is not granted in the following situations:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-6 space-y-2">
        <li>You purchased a lifetime license but did not use ScaleFlow after the 60-day window.</li>
        <li>You no longer need the service or decide that it is not suitable for your business after 60 days.</li>
        <li>You did not achieve a particular advertising performance, financial result, or business outcome.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        These circumstances remain subject to any refund rights that cannot legally be excluded.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. How to Request a Refund</h2>
      <p className="text-slate-300 text-sm mb-3">
        To request a refund within the 60-day guarantee period, please contact AppSumo support directly through your AppSumo account. For other inquiries, email <strong className="text-white"><a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></strong> with the following information:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-4 space-y-2">
        <li>The email address used for your purchase.</li>
        <li>Your AppSumo order reference or invoice ID.</li>
        <li>A clear explanation of the reason for your request.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        We will assess your request and respond within a reasonable period.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. AppSumo Payment Processing</h2>
      <p className="text-slate-300 text-sm mb-2">
        Payments for ScaleFlow lifetime deals are processed through AppSumo, our distribution partner.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        AppSumo maintains its own buyer terms, payment procedures, and refund or chargeback processes. 
      </p>
      <p className="text-slate-300 text-sm mb-6">
        If a refund is approved through AppSumo, it will be processed through your original payment method, subject to their procedures and processing times.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. Consumer Rights and Applicable Law</h2>
      <p className="text-slate-300 text-sm mb-2">
        Nothing in this policy excludes, restricts, or overrides any consumer right or legal protection that cannot lawfully be excluded or restricted under applicable law.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Where applicable law grants you a mandatory right to a refund, that right will prevail over any conflicting provision in this policy.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Contact Information</h2>
      <p className="text-slate-300 text-sm mb-2">
        For questions about lifetime access, billing, or support requests, contact:
      </p>
      <p className="text-slate-300 text-sm mb-1">
        <strong className="text-white">ScaleFlow Support</strong>
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Email: <strong className="text-white"><a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></strong>
        <br />
        <span className="text-slate-400 text-xs">Please include &ldquo;Refund Request&rdquo; or &ldquo;Support Inquiry&rdquo; in your email subject line to help us identify your request.</span>
      </p>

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
