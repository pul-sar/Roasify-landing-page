import { Link } from "react-router-dom";

export default function AppSumoContact() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">AppSumo VIP Contact & Support</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: November 2026</p>

      {/* We're Here to Help */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">We&apos;re Here to Help</h2>
      <p className="text-slate-300 text-sm mb-3">
        Need help with ScaleFlow, your AppSumo lifetime license, code activation, or account? We&apos;re here to help.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Whether you have a question about analyzing your Meta Ads campaigns, redeeming your AppSumo license key, accessing your account, or resolving a technical issue, please contact our support team.
      </p>

      {/* Contact Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">Contact Information</h2>
      <div className="my-4 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">Company:</strong> EPRENEUR LTD</p>
        <p><strong className="text-slate-200">Company Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
        <p><strong className="text-slate-200">Support Email:</strong> <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></p>
      </div>
      <p className="text-slate-300 text-sm mb-3">
        <strong className="text-white">Support Hours:</strong> Monday–Friday, excluding public holidays.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        We aim to respond to support requests within 2 business days. Response times may vary depending on the nature and complexity of your request.
      </p>

      {/* What Can We Help You With? */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">What Can We Help You With?</h2>
      
      <h3 className="text-lg font-medium mt-4 mb-2 text-white">Account and License Key Activation</h3>
      <p className="text-slate-300 text-sm mb-4">
        Contact us if you have trouble redeeming your AppSumo code, registering, signing in, accessing your account, or using ScaleFlow.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">AppSumo Tier & Licensing</h3>
      <p className="text-slate-300 text-sm mb-3">
        If you have questions about your AppSumo tier limits (Tier 1, Tier 2, Tier 3), active ad account caps, or upgrading your lifetime deal, contact us using the email address associated with your ScaleFlow account.
      </p>
      <p className="text-slate-300 text-sm mb-4">
        ScaleFlow AppSumo licenses are verified upon registration. Depending on your request, we may direct you to the AppSumo redemption portal or customer support for invoice verification.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">Refund and Cancellation Requests (60 Days)</h3>
      <p className="text-slate-300 text-sm mb-3">
        All AppSumo purchases are covered by AppSumo&apos;s standard 60-day money-back guarantee. Refund requests should be submitted directly through your AppSumo customer dashboard.
      </p>
      <p className="text-slate-300 text-sm mb-4">
        If you experience technical difficulty before requesting a refund, please reach out with your account email and a brief description of the issue so we can help resolve it.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">Technical Issues</h3>
      <p className="text-slate-300 text-sm mb-3">
        If ScaleFlow is not working as expected, please describe the issue and include the steps needed to reproduce it. Screenshots or error messages may help us investigate.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        For your security, do not email passwords, full payment card details, or other sensitive authentication information.
      </p>

      {/* Before Contacting Support */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">Before Contacting Support</h2>
      <p className="text-slate-300 text-sm mb-2">To help us resolve your request efficiently, please include:</p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>The email address associated with your ScaleFlow account.</li>
        <li>Your AppSumo License Key (if related to code activation or tier issues).</li>
        <li>A clear description of your question or issue.</li>
        <li>Any relevant error message or screenshot, if applicable.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        Please do not send confidential advertising data unless it is necessary and you have removed sensitive information.
      </p>

      {/* Data and Privacy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">Data and Privacy</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow processes the Meta Ads campaign data you submit for analysis locally in your browser. ScaleFlow does not upload that submitted campaign data to its servers or transmit it to external services for analysis.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        For more information about personal information and account data, please read our Privacy Policy.
      </p>

      {/* Important Notice */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">Important Notice</h2>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow is an independent advertising analysis tool and is not affiliated with, endorsed by, or officially connected to Meta Platforms, Inc.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        AppSumo lifetime purchases are processed by AppSumo, which handles invoice and refund processing for purchases made on their platform.
      </p>

      {/* Legal Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">Legal Information</h2>
      <div className="my-4 rounded-xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300 space-y-1">
        <p><strong className="text-slate-200">EPRENEUR LTD</strong></p>
        <p><strong className="text-slate-200">Company Number:</strong> 15935515</p>
        <p><strong className="text-slate-200">Registered Address:</strong> 20 Wenlock Road, London, United Kingdom, N1 7GU</p>
      </div>
      <p className="text-slate-300 text-sm mb-8">
        For all support enquiries, please email <a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a>.
      </p>

      {/* Back to AppSumo Offer Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <Link to="/appsumo" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to AppSumo Offer</Link>
      </div>
    </div>
  );
}

