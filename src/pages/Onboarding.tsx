import React, { useState, useEffect } from 'react'
import { ArrowRight, Check, Upload, Link2, Palette, Sparkles, Zap, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

const STEPS = [
  { id: 1, label: 'Connect Ad Account', icon: <Link2 size={20} /> },
  { id: 2, label: 'Brand Basics', icon: <Palette size={20} /> },
  { id: 3, label: 'AI Scanning', icon: <Sparkles size={20} /> },
  { id: 4, label: 'Your Insights', icon: <Zap size={20} /> },
]

const SCAN_MESSAGES = [
  'Connecting to Meta Ads API...',
  'Analyzing 14 campaigns, 42 ad sets, 186 ads...',
  'Scanning for performance anomalies...',
  'Detecting creative fatigue patterns...',
  'Calculating budget pacing efficiency...',
  'Running root-cause diagnosis on 3 anomalies...',
  'Ranking insights by dollar impact...',
  'Generating your first Morning Brief...',
]

export function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [connected, setConnected] = useState(false)
  const [brandUrl, setBrandUrl] = useState('')
  const [scanProgress, setScanProgress] = useState(0)
  const [scanMessage, setScanMessage] = useState('')
  const [scanComplete, setScanComplete] = useState(false)
  const [colorsExtracted, setColorsExtracted] = useState(false)

  // Scanning simulation
  useEffect(() => {
    if (currentStep !== 3) return
    setScanProgress(0)
    setScanComplete(false)
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 8 + 2
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setScanComplete(true)
      }
      setScanProgress(Math.min(100, progress))
      const msgIndex = Math.min(Math.floor(progress / (100 / SCAN_MESSAGES.length)), SCAN_MESSAGES.length - 1)
      setScanMessage(SCAN_MESSAGES[msgIndex])
    }, 400)
    return () => clearInterval(interval)
  }, [currentStep])

  return (
    <div className="min-h-[calc(100vh-var(--topbar-height))] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] text-sm font-medium mb-4">
            <Sparkles size={14} />
            Setup takes less than 10 minutes
          </div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">
            Welcome to <span className="gradient-text">Jocket</span>
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Connect your ad account and get AI-powered insights in minutes.
          </p>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-center gap-2 mb-10 animate-slide-up" style={{ animationDelay: '60ms' }}>
          {STEPS.map((step, i) => (
            <React.Fragment key={step.id}>
              <div className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300',
                step.id === currentStep
                  ? 'bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]'
                  : step.id < currentStep
                  ? 'text-[var(--color-severity-green)]'
                  : 'text-[var(--color-text-tertiary)]'
              )}>
                <div className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all',
                  step.id === currentStep
                    ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)]/20'
                    : step.id < currentStep
                    ? 'border-[var(--color-severity-green)] bg-[var(--color-severity-green)]/20'
                    : 'border-[var(--color-surface-border-strong)]'
                )}>
                  {step.id < currentStep ? <Check size={14} /> : step.id}
                </div>
                <span className="text-sm font-medium hidden sm:block">{step.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight size={16} className="text-[var(--color-text-tertiary)]" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        <div className="rounded-3xl bg-[var(--color-surface-raised)] border border-[var(--color-surface-border)] shadow-sm p-8 sm:p-10 animate-scale-in">
          {/* Step 1: Connect */}
          {currentStep === 1 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mx-auto shadow-lg">
                <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Connect Your Meta Ads Account</h2>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Jocket uses OAuth 2.0 to securely connect. We never store your password.
                </p>
              </div>
              {!connected ? (
                <Button
                  size="lg"
                  className="bg-[#1877F2] hover:bg-[#166FE5] text-white px-8"
                  onClick={() => setConnected(true)}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Connect with Meta
                </Button>
              ) : (
                <div className="space-y-4 animate-scale-in">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-severity-green-bg)] text-[var(--color-severity-green)]">
                    <Check size={18} />
                    <span className="font-medium">Meta Ads connected successfully</span>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--color-surface-overlay)]/50 text-left">
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      Found <span className="font-semibold text-[var(--color-text-primary)]">14 campaigns</span>, <span className="font-semibold text-[var(--color-text-primary)]">42 ad sets</span>, <span className="font-semibold text-[var(--color-text-primary)]">186 ads</span>
                    </p>
                  </div>
                  <Button size="lg" onClick={() => setCurrentStep(2)}>
                    Continue
                    <ArrowRight size={16} />
                  </Button>
                </div>
              )}
              <div className="flex items-center justify-center gap-6 pt-4 border-t border-[var(--color-surface-border)]">
                <button className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] transition-colors opacity-40 cursor-not-allowed">
                  + Google Ads (coming soon)
                </button>
                <button className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] transition-colors opacity-40 cursor-not-allowed">
                  + TikTok Ads (coming soon)
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Brand */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Tell Us About Your Brand</h2>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Paste your website URL and we'll extract your brand identity automatically.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Website URL (auto-extract)</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={brandUrl}
                    onChange={(e) => setBrandUrl(e.target.value)}
                    placeholder="https://yourbrand.com"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--color-surface-base)] border border-[var(--color-surface-border-strong)] text-[var(--color-text-primary)] text-sm placeholder:text-[var(--color-text-tertiary)] outline-none focus:border-[var(--color-brand-primary)] transition-colors"
                  />
                  <Button onClick={() => setColorsExtracted(true)}>
                    Extract
                  </Button>
                </div>
              </div>

              {colorsExtracted && (
                <div className="animate-slide-up space-y-4">
                  <div className="p-4 rounded-lg bg-[var(--color-severity-green-bg)] border border-[var(--color-severity-green)]/20">
                    <div className="flex items-center gap-2 text-sm text-[var(--color-severity-green)] font-medium">
                      <Check size={16} />
                      Brand identity extracted successfully
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-[var(--color-surface-overlay)]/50">
                      <p className="text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">Colors Detected</p>
                      <div className="flex gap-2">
                        {['#D71921', '#F8F9FA', '#E2E8F0', '#0F172A', '#3b82f6'].map((c) => (
                          <div key={c} className="w-8 h-8 rounded-lg shadow-sm border border-[var(--color-surface-border)]" style={{ backgroundColor: c }} title={c} />
                        ))}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-[var(--color-surface-border)] bg-[var(--color-surface-overlay)]/30">
                      <p className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">Typography</p>
                      <p className="text-sm text-[var(--color-text-primary)] font-bold">Inter, Outfit</p>
                      <p className="text-xs text-[var(--color-text-tertiary)] mt-1 font-medium">Weight: Regular, Semi-Bold, Bold</p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Or upload your logo</label>
                <div className="border-2 border-dashed border-[var(--color-surface-border-strong)] rounded-xl p-8 text-center hover:border-[var(--color-brand-primary)] transition-colors cursor-pointer">
                  <Upload size={24} className="mx-auto text-[var(--color-text-tertiary)] mb-2" />
                  <p className="text-sm text-[var(--color-text-tertiary)]">Drop your logo here or click to upload</p>
                  <p className="text-xs text-[var(--color-text-tertiary)] mt-1">SVG, PNG, JPG • Max 5MB</p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setCurrentStep(1)}>Back</Button>
                <Button onClick={() => setCurrentStep(3)}>
                  Continue
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Scanning */}
          {currentStep === 3 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] flex items-center justify-center mx-auto shadow-[var(--shadow-glow-brand)]">
                <Sparkles size={28} className={cn('text-white', !scanComplete && 'animate-pulse')} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
                  {scanComplete ? 'Analysis Complete!' : 'Analyzing Your Campaigns'}
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {scanComplete
                    ? 'We found 5 insights that could save you $1,240/day.'
                    : 'Our AI is scanning your campaigns for anomalies, fatigue, and opportunities.'}
                </p>
              </div>

              <div className="space-y-3">
                <Progress value={scanProgress} className="h-3" indicatorClassName="bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)]" />
                <p className="text-sm text-[var(--color-text-tertiary)] animate-pulse min-h-[20px]">
                  {scanMessage}
                </p>
              </div>

              {scanComplete && (
                <div className="space-y-4 animate-scale-in">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-[var(--color-severity-red-bg)]">
                      <p className="text-2xl font-bold text-[var(--color-severity-red)]">3</p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">Urgent Issues</p>
                    </div>
                    <div className="p-4 rounded-lg bg-[var(--color-severity-amber-bg)]">
                      <p className="text-2xl font-bold text-[var(--color-severity-amber)]">2</p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">Need Review</p>
                    </div>
                    <div className="p-4 rounded-lg bg-[var(--color-severity-blue-bg)]">
                      <p className="text-2xl font-bold text-[var(--color-severity-blue)]">3</p>
                      <p className="text-xs text-[var(--color-text-tertiary)]">Opportunities</p>
                    </div>
                  </div>
                  <Button size="lg" onClick={() => setCurrentStep(4)}>
                    View Your Insights
                    <ArrowRight size={16} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Step 4: First Insights */}
          {currentStep === 4 && (
            <div className="text-center space-y-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--color-severity-green)] to-[var(--color-brand-secondary)] flex items-center justify-center mx-auto shadow-lg">
                  <Check size={36} className="text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[var(--color-severity-amber)] rounded-full flex items-center justify-center text-white text-sm font-bold animate-bounce">
                  🎉
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
                  You're All Set!
                </h2>
                <p className="text-[var(--color-text-secondary)]">
                  Your first Morning Brief is ready. You've just set up faster than logging into Meta Ads Manager.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-r from-[var(--color-brand-primary)]/10 to-[var(--color-brand-secondary)]/10 border border-[var(--color-brand-primary)]/20">
                <p className="text-sm text-[var(--color-text-primary)] font-medium mb-1">💡 First Action Available</p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Ad Set 'Spring Essentials' has a creative fatigue issue costing $280/day. A replacement is ready to deploy.
                </p>
              </div>
              <Button
                size="lg"
                onClick={() => window.location.href = '/'}
                className="bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-brand-secondary)] hover:shadow-[var(--shadow-glow-brand)]"
              >
                <Zap size={18} />
                Open Your Morning Brief
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
