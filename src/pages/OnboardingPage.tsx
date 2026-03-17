import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Upload,
  Globe,
  Palette,
} from 'lucide-react';

export function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [metaConnected, setMetaConnected] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);

  const connectMeta = () => {
    setMetaConnected(true);
    setTimeout(() => setStep(2), 800);
  };

  const submitBrand = () => {
    if (!brandName) return;
    setStep(3);
    setScanning(true);
    // Simulate scanning progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setScanComplete(true);
        setScanning(false);
      }
      setScanProgress(Math.min(progress, 100));
    }, 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-violet-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">Jocket</span>
          </div>
          <p className="text-slate-400 text-sm">
            AI Marketing Intelligence & Action OS
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step > s
                    ? 'bg-green-500 text-white'
                    : step === s
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-12 h-0.5 ${
                    step > s ? 'bg-green-500' : 'bg-slate-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Connect Meta */}
        {step === 1 && (
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Connect Your Ad Account
              </h2>
              <p className="text-sm text-gray-500">
                Connect Meta Ads to get your first AI insights in under 10
                minutes.
              </p>
            </div>

            <button
              onClick={connectMeta}
              disabled={metaConnected}
              className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                metaConnected
                  ? 'bg-green-100 text-green-700'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {metaConnected ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Meta Ads Connected
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  Connect Meta Ads
                </>
              )}
            </button>

            <div className="mt-4 space-y-2">
              <button
                disabled
                className="w-full py-3 rounded-xl font-medium text-sm border border-gray-200 text-gray-400 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google Ads (Coming in Phase 2)
              </button>
              <button
                disabled
                className="w-full py-3 rounded-xl font-medium text-sm border border-gray-200 text-gray-400 flex items-center justify-center gap-2"
              >
                TikTok Ads (Coming in Phase 2)
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Brand Setup */}
        {step === 2 && (
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Palette className="w-7 h-7 text-violet-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Set Up Your Brand
              </h2>
              <p className="text-sm text-gray-500">
                We'll extract your brand assets automatically.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Acme Store"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Website URL (optional)
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://yourstore.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-400 mt-1">
                  We'll auto-extract logo, colors, and fonts
                </p>
              </div>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-violet-300 transition-colors">
                <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  Or upload logo & brand guidelines
                </p>
              </div>
            </div>

            <button
              onClick={submitBrand}
              disabled={!brandName}
              className="w-full mt-6 py-3.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-40"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 3: AI Scanning */}
        {step === 3 && (
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                {scanning ? (
                  <Loader2 className="w-7 h-7 text-amber-600 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-7 h-7 text-green-600" />
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {scanning ? 'Scanning Your Campaigns' : 'Your Insights Are Ready!'}
              </h2>
              <p className="text-sm text-gray-500">
                {scanning
                  ? 'Analyzing 14 campaigns, 42 ad sets, 186 ads...'
                  : '5 action items ranked by dollar impact'}
              </p>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-300"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Anomaly detection</span>
                <span>Fatigue scan</span>
                <span>Budget analysis</span>
              </div>
            </div>

            {scanning && (
              <div className="space-y-3">
                {[
                  { text: 'Connected to Meta Ads account', done: scanProgress > 10 },
                  { text: 'Ingesting campaign performance data', done: scanProgress > 30 },
                  { text: 'Running anomaly detection models', done: scanProgress > 55 },
                  { text: 'Analyzing creative fatigue signals', done: scanProgress > 75 },
                  { text: 'Generating insight cards', done: scanProgress > 90 },
                ].map((item) => (
                  <div
                    key={item.text}
                    className={`flex items-center gap-2 text-sm transition-all ${
                      item.done ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0" />
                    )}
                    {item.text}
                  </div>
                ))}
              </div>
            )}

            {scanComplete && (
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                  <span className="text-sm text-gray-700">
                    2 critical issues found — $465/day at risk
                  </span>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-sm text-gray-700">
                    2 optimization opportunities — $11,320 recoverable
                  </span>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
                  <span className="text-sm text-gray-700">
                    1 scaling opportunity — $600/day potential
                  </span>
                </div>

                <button
                  onClick={() => navigate('/brief')}
                  className="w-full mt-4 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  View Your Morning Brief <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
