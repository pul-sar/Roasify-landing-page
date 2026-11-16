export function Privacy() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-16 max-w-4xl mx-auto font-sans leading-relaxed selection:bg-blue-500/30">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-slate-400 mb-8">Last Updated: October 28, 2026</p>

      {/* 1. Introduction */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">1. Introduction</h2>
      <p className="text-slate-300 text-sm mb-3">
        Welcome to ScaleFlow (&ldquo;ScaleFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;).
      </p>
      <p className="text-slate-300 text-sm mb-3">
        ScaleFlow is a web-based application designed to help users analyze Facebook Ads campaign data, evaluate advertising performance, identify potential issues, and generate campaign insights and reports.
      </p>
      <p className="text-slate-300 text-sm mb-3">
        This Privacy Policy explains what information we collect, how we use it, how it is processed and protected, and what rights you may have regarding your information when you use our website and services.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        By accessing or using ScaleFlow, you acknowledge that you have read this Privacy Policy.
      </p>

      {/* 2. Information We Collect */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">2. Information We Collect</h2>
      <p className="text-slate-300 text-sm mb-4">
        Depending on how you use ScaleFlow, we may collect the following categories of information.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.1 Account Information</h3>
      <p className="text-slate-300 text-sm mb-2">
        When you create an account, we may collect information such as:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Name</li>
        <li>Email address</li>
        <li>Authentication information required to create and access your account</li>
        <li>Account identifiers and related account information</li>
      </ul>
      <p className="text-slate-300 text-sm mb-4">
        If you register or sign in using Google, certain account information may be provided by Google according to your authentication settings and permissions.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.2 Subscription and Payment Information</h3>
      <p className="text-slate-300 text-sm mb-2">
        If you purchase a paid subscription, payment and billing information is processed by our online reseller and Merchant of Record, Paddle (Paddle.com).
      </p>
      <p className="text-slate-300 text-sm mb-2">
        We may receive limited information about your subscription, such as your subscription status, billing plan, transaction status, and customer identifier, to manage your access to ScaleFlow.
      </p>
      <p className="text-slate-300 text-sm mb-4">
        Your payment card details are handled directly by Paddle according to its own privacy and security practices. ScaleFlow does not store complete payment card details on its own servers.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.3 Facebook Ads Campaign Data</h3>
      <p className="text-slate-300 text-sm mb-2">
        You may provide Facebook Ads campaign data by uploading a supported file or entering or pasting data into the application, depending on the available features.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        This data may contain advertising metrics such as spend, impressions, clicks, purchases, revenue, and other campaign performance information.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        The campaign data you submit for standard dashboard analysis is processed locally within your browser. ScaleFlow does not upload your full CSV campaign files to its servers for persistent storage.
      </p>
      <p className="text-slate-300 text-sm mb-4">
        Please ensure that any data you provide is appropriate for your use of ScaleFlow and that you have the necessary rights or permissions to use it.
      </p>

      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.4 Technical and Usage Information</h3>
      <p className="text-slate-300 text-sm mb-2">
        When you access the website, certain technical information may be processed by the website infrastructure or service providers. Depending on the services and configurations in use, this may include information such as browser type, device information, basic diagnostic data, and security-related logs.
      </p>
      <p className="text-slate-300 text-sm mb-4">
        We use such information only where necessary for purposes such as operating the website, maintaining security, troubleshooting technical issues, and improving service reliability.
      </p>

      {/* NEW ADDITION: 2.5 AI Media Buyer Copilot Queries & Context */}
      <h3 className="text-lg font-medium mt-4 mb-2 text-white">2.5 AI Media Buyer Copilot Queries & Context</h3>
      <p className="text-slate-300 text-sm mb-2">
        When you interact with the AI Media Buyer Copilot feature, your text prompts along with relevant summarized campaign metrics (such as aggregated ROAS, CPA, spend, and net margin indicators) are transmitted securely via encrypted edge functions to generate real-time analytical responses.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        We track query counts per account solely to enforce monthly subscription plan limits. Your AI prompts and campaign metrics are processed transiently to fulfill your request and are never sold, shared with advertisers, or used to train third-party public AI models.
      </p>

      {/* 3. Account Registration and Authentication */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">3. Account Registration and Authentication</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow uses Supabase Authentication to support account registration and sign-in.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        You may be able to create an account using your name, email address, and password, or sign in using Google if that option is available.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        Authentication information is processed by the authentication provider to verify your identity and maintain your account session. We use the information necessary to manage account access and provide the service.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your account information is handled separately from the Facebook Ads campaign data that you submit for local browser-based analysis.
      </p>

      {/* 4. How We Use Information */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">4. How We Use Information</h2>
      <p className="text-slate-300 text-sm mb-2">
        We may use information collected through ScaleFlow to:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Create and manage user accounts.</li>
        <li>Authenticate users and maintain secure access.</li>
        <li>Manage subscriptions, query quotas, and verify subscription status.</li>
        <li>Provide access to features available under your subscription, including AI Copilot insights.</li>
        <li>Process payments and manage billing-related matters through our payment provider.</li>
        <li>Respond to support requests and user inquiries.</li>
        <li>Maintain website functionality, security, and reliability.</li>
        <li>Diagnose technical problems and prevent misuse.</li>
        <li>Comply with applicable legal obligations.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-6">
        We do not use your submitted Facebook Ads campaign data for server-side persistent storage. Standard dashboard calculations are processed locally in your browser to generate the results you request.
      </p>

      {/* 5. Cookies and Similar Technologies */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">5. Cookies and Similar Technologies</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow and its service providers may use cookies, browser storage, or similar technologies where necessary to support authentication, maintain sessions, remember relevant settings, protect the website, or provide essential functionality.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        The specific technologies used may depend on the website configuration and the services enabled.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        You can manage cookies through your browser settings. Disabling certain cookies or browser storage may affect your ability to sign in or use some features.
      </p>

      {/* 6. Data Processing, Storage, and Retention */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">6. Data Processing, Storage, and Retention</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow processes the Facebook Ads campaign data you provide directly within your browser to generate campaign performance analyses, metrics, insights, and reports.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        Your submitted CSV campaign files are processed locally in your browser and are not stored on ScaleFlow servers as persistent campaign records. When you query the AI Media Buyer Copilot, only the specific prompt and relevant summarized metrics required to answer your question are processed transiently in real time.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        The sample campaign data displayed in ScaleFlow is predefined demonstration data included in the application. It is separate from the campaign data you submit for analysis.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        Account registration, AI query usage counters, and authentication information are handled separately through Supabase. This account information is distinct from the raw Facebook Ads campaign files processed locally in your browser.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Information associated with your account, subscription, payments, and technical operation may be retained for as long as reasonably necessary to provide the service, manage your subscription, maintain security, resolve disputes, and comply with applicable legal obligations. The retention practices of third-party service providers are governed by their respective policies.
      </p>

      {/* 7. Third-Party Service Providers */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">7. Third-Party Service Providers</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow relies on certain third-party providers to support its operations. Depending on the features you use and the website configuration, these may include:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li><strong className="text-white">Supabase:</strong> for account authentication, database management, usage tracking, and secure edge functions.</li>
        <li><strong className="text-white">AI Inference Providers:</strong> for processing real-time AI Media Buyer Copilot queries under strict data-privacy and zero-training agreements.</li>
        <li><strong className="text-white">Google:</strong> for Google sign-in, if you choose to use that option.</li>
        <li><strong className="text-white">Paddle:</strong> as our online reseller and Merchant of Record for payment processing, billing, tax compliance, and subscription management.</li>
        <li><strong className="text-white">Website hosting and infrastructure providers:</strong> to make the website available and maintain its technical operation.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-2">
        These providers may process information necessary to perform their services. Their processing of personal information is governed by their respective privacy policies and terms.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow does not transmit your raw Facebook Ads CSV files to these providers for persistent storage or advertising purposes.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        We encourage you to review the relevant third-party privacy policies before using their services.
      </p>

      {/* 8. Data Security */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">8. Data Security</h2>
      <p className="text-slate-300 text-sm mb-2">
        We take reasonable measures to protect the information associated with ScaleFlow against unauthorized access, misuse, alteration, or disclosure.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        These measures may include the use of authentication services, encrypted TLS transmissions, access controls, and security practices appropriate to the website&apos;s operation.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        However, no website, internet transmission, or electronic storage method can be guaranteed to be completely secure. We cannot guarantee absolute security.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        You are responsible for maintaining the confidentiality of your login credentials and for using a secure device and browser when accessing your account.
      </p>

      {/* 9. Data Sharing and Disclosure */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">9. Data Sharing and Disclosure</h2>
      <p className="text-slate-300 text-sm mb-2">
        We do not sell your personal information or your advertising data.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        We may share limited information when necessary with service providers that support account authentication, AI query execution, subscription management, payments, website hosting, and security, as described in this Privacy Policy.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        We may also disclose information where required by law, where necessary to respond to valid legal requests, to protect the rights and security of ScaleFlow or its users, or to address suspected fraud or abuse.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your submitted Facebook Ads CSV files are processed locally in your browser and are not shared with external parties by ScaleFlow.
      </p>

      {/* 10. Your Privacy Rights */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">10. Your Privacy Rights</h2>
      <p className="text-slate-300 text-sm mb-2">
        Depending on your location and applicable law, you may have rights regarding your personal information, which may include the right to:
      </p>
      <ul className="list-disc pl-5 text-slate-300 text-sm mb-3 space-y-1">
        <li>Request access to personal information associated with your account.</li>
        <li>Request correction of inaccurate personal information.</li>
        <li>Request deletion of your account or personal information, subject to applicable legal and operational requirements.</li>
        <li>Object to or request restrictions on certain processing activities where applicable.</li>
        <li>Withdraw consent where processing is based on consent.</li>
        <li>Submit a privacy-related complaint to the relevant data protection authority.</li>
      </ul>
      <p className="text-slate-300 text-sm mb-2">
        To make a privacy-related request, contact us using the email address provided in the Contact section below.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        We may need to verify your identity before responding to certain requests. Some information may need to be retained where required by law or where a legitimate operational or legal reason applies.
      </p>

      {/* 11. Children's Privacy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">11. Children&apos;s Privacy</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow is not intended for children who are below the minimum age required to use the service under applicable law.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        We do not knowingly collect personal information from children in violation of applicable legal requirements. If you believe a child has provided personal information to us inappropriately, please contact us so that we can review the matter and take appropriate action.
      </p>

      {/* 12. International Data Processing */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">12. International Data Processing</h2>
      <p className="text-slate-300 text-sm mb-2">
        ScaleFlow and its third-party service providers may operate in different countries. As a result, account, subscription, payment, or technical information may be processed in countries other than the country where you live, subject to the applicable providers&apos; practices and relevant legal requirements.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        Where required, appropriate safeguards will be applied to international transfers of personal information.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        The Facebook Ads CSV files you submit for analysis are processed locally in your browser and are not transmitted to external services by ScaleFlow for persistent storage.
      </p>

      {/* 13. Changes to This Privacy Policy */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">13. Changes to This Privacy Policy</h2>
      <p className="text-slate-300 text-sm mb-2">
        We may update this Privacy Policy from time to time to reflect changes in ScaleFlow, our service providers, our practices, or applicable legal requirements.
      </p>
      <p className="text-slate-300 text-sm mb-2">
        When we make changes, we will update the &ldquo;Last Updated&rdquo; date at the top of this page. Where required by law, we will provide additional notice of significant changes.
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Your continued use of ScaleFlow after an updated Privacy Policy becomes effective indicates your acknowledgment of the revised policy, to the extent permitted by applicable law.
      </p>

      {/* 14. Contact Us */}
      <h2 className="text-xl font-semibold mt-6 mb-2 text-blue-400">14. Contact Us</h2>
      <p className="text-slate-300 text-sm mb-2">
        If you have questions about this Privacy Policy or wish to make a privacy-related request, contact us at:
      </p>
      <p className="text-slate-300 text-sm mb-6">
        Email: <strong className="text-white"><a href="mailto:support@scaleflow.site" className="text-blue-400 hover:underline">support@scaleflow.site</a></strong>
        <br />
        <span className="text-slate-400 text-xs">Please use this email address for privacy questions, account-related requests, or concerns about how information is handled.</span>
      </p>

      {/* Back to Home Button */}
      <div className="mt-12 pt-6 border-t border-white/10">
        <a href="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">&larr; Back to Home</a>
      </div>
    </div>
  );
}
