import { useState } from "react";
// ... (l-imports lokhrin)

export default function AppSumoLanding() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRedeemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Hna fin gha t-sift l-request l backend dyalk bch y-taktivia l-code
      const response = await fetch("https://plateform.scaleflow.site/api/v1/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, licenseKey }),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "https://plateform.scaleflow.site/dashboard";
        }, 2000);
      } else {
        alert("Invalid license key or already activated.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white ...">
      {/* ... (dakchi li 9bl f l-page) */}

      {/* Buttona li kat-3yt l-modal wla t-diih */}
      <button 
        onClick={() => setIsModalOpen(true)} 
        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-extrabold..."
      >
        Activate Lifetime License
      </button>

      {/* Pop-up Modal dyal Activation (Email + Code) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold cursor-pointer"
            >
              &times;
            </button>

            <h3 className="text-2xl font-black text-white mb-2">Activate Your AppSumo Code</h3>
            <p className="text-gray-400 text-sm mb-6">Enter your email and your AppSumo license key to unlock lifetime access instantly.</p>

            {success ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-center font-bold">
                🎉 License activated successfully! Redirecting to your dashboard...
              </div>
            ) : (
              <form onSubmit={handleRedeemSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Your Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="media.buyer@store.com"
                    className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">AppSumo License Key</label>
                  <input 
                    type="text" 
                    required
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                    placeholder="AS-XXXX-YYYY-ZZZZ"
                    className="w-full bg-[#030712] border border-gray-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer mt-4"
                >
                  {loading ? "Verifying & Activating..." : "Verify & Activate License"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
