import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronRight, CheckCircle2, RefreshCw, Server, Search } from 'lucide-react'
import { Integration } from '@/data/mockIntegrations'
import { cn } from '@/lib/utils'

interface ConnectionWorkflowModalProps {
  isOpen: boolean
  integration: Integration | null
  onClose: () => void
  onSuccess: (id: string) => void
}

type Step = 'auth' | 'select' | 'syncing' | 'success'

export function ConnectionWorkflowModal({ isOpen, integration, onClose, onSuccess }: ConnectionWorkflowModalProps) {
  const [step, setStep] = useState<Step>('auth')
  const [selectedAccounts, setSelectedAccounts] = useState<Set<string>>(new Set(['acc-1']))

  useEffect(() => {
    if (isOpen) {
      setStep('auth')
      setSelectedAccounts(new Set(['acc-1']))
    }
  }, [isOpen])

  if (!isOpen || !integration) return null

  const handleAuth = () => setStep('select')
  
  const handleConnect = () => {
    setStep('syncing')
    setTimeout(() => {
      setStep('success')
    }, 1500)
  }

  const handleFinish = () => {
    onSuccess(integration.id)
    onClose()
  }

  const toggleAccount = (id: string) => {
    const next = new Set(selectedAccounts)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedAccounts(next)
  }

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-[24px]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity" onClick={step === 'syncing' ? undefined : onClose} />

      <div className="relative w-full max-w-[500px] bg-[var(--fw-bg-surface)] rounded-[8px] overflow-hidden shadow-[var(--fw-shadow-lg)] border border-[var(--fw-border)] animate-in fade-in zoom-in-95 duration-200 flex flex-col">
        
        {/* Header */}
        <div className="px-[24px] py-[20px] border-b border-[var(--fw-border)] flex items-center justify-between">
          <div className="flex items-center gap-[12px]">
            <img src={integration.iconUrl} alt={integration.name} className="w-[32px] h-[32px] rounded-[6px] object-contain bg-white border border-[var(--fw-border)] p-[4px]" />
            <div>
              <h2 className="text-[16px] font-[600] text-[var(--fw-text-primary)] leading-snug">Connect {integration.name}</h2>
              <p className="text-[13px] font-[500] text-[var(--fw-text-secondary)] mt-[2px]">Step {step === 'auth' ? 1 : step === 'select' ? 2 : 3} of 3</p>
            </div>
          </div>
          {step !== 'syncing' && (
            <button onClick={onClose} className="p-[6px] rounded-[6px] hover:bg-[var(--fw-bg-hover)] text-[var(--fw-text-muted)] hover:text-[var(--fw-text-primary)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[var(--fw-border)]">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="px-[24px] py-[32px] bg-[var(--fw-bg-page)] min-h-[300px] flex flex-col">
          
          {step === 'auth' && (
            <div className="flex flex-col items-center justify-center text-center flex-1">
              <div className="w-[64px] h-[64px] rounded-full bg-[var(--fw-blue-bg)] flex items-center justify-center mb-[16px]">
                <Server size={28} className="text-[var(--fw-blue)]" />
              </div>
              <h3 className="text-[16px] font-[600] text-[var(--fw-text-primary)] mb-[8px]">Authentication Required</h3>
              <p className="text-[14px] text-[var(--fw-text-secondary)] font-[500] max-w-[300px] leading-relaxed">
                Jocket requires read-only access to your {integration.name} account to sync campaigns, audiences, and performance metrics.
              </p>
            </div>
          )}

          {step === 'select' && (
            <div className="flex flex-col flex-1">
              <h3 className="text-[14px] font-[600] text-[var(--fw-text-primary)] mb-[16px]">Select Ad Accounts to Sync</h3>
              <div className="relative mb-[16px]">
                <Search size={14} className="absolute left-[12px] top-1/2 -translate-y-1/2 text-[var(--fw-text-muted)]" />
                <input 
                  type="text" 
                  placeholder="Search accounts..." 
                  className="w-full pl-[32px] pr-[12px] py-[8px] rounded-[6px] border border-[var(--fw-border)] bg-[var(--fw-bg-surface)] text-[13px] outline-none focus:border-[var(--fw-green-border)] focus:ring-1 focus:ring-[var(--fw-green-border)]"
                />
              </div>
              
              <div className="flex bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[6px] flex-col overflow-hidden max-h-[220px] overflow-y-auto">
                {[
                  { id: 'acc-1', name: 'Global Marketing - Q3', aid: 'ID: 109348123' },
                  { id: 'acc-2', name: 'Retargeting EMEA', aid: 'ID: 981245124' },
                  { id: 'acc-3', name: 'Cold Acquisition - US', aid: 'ID: 884129481' },
                ].map(acc => (
                  <label key={acc.id} className="flex items-center gap-[12px] p-[12px_16px] border-b border-[var(--fw-border)] last:border-0 hover:bg-[var(--fw-bg-hover)] cursor-pointer transition-colors">
                    <input 
                      type="checkbox" 
                      className="w-[16px] h-[16px] rounded-[4px] border-[var(--fw-border)] text-[var(--fw-green)] focus:ring-[var(--fw-green)]" 
                      checked={selectedAccounts.has(acc.id)}
                      onChange={() => toggleAccount(acc.id)}
                    />
                    <div className="flex flex-col">
                      <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">{acc.name}</span>
                      <span className="text-[11px] font-[500] text-[var(--fw-text-muted)]">{acc.aid}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 'syncing' && (
            <div className="flex flex-col items-center justify-center text-center flex-1">
               <RefreshCw size={32} className="text-[var(--fw-green)] animate-spin mb-[16px]" />
               <h3 className="text-[16px] font-[600] text-[var(--fw-text-primary)] mb-[8px]">Establishing Connection...</h3>
               <p className="text-[14px] text-[var(--fw-text-secondary)] font-[500]">Securely fetching tokens and initializing historical data sync.</p>
            </div>
          )}

          {step === 'success' && (
             <div className="flex flex-col items-center justify-center text-center flex-1">
               <div className="w-[64px] h-[64px] rounded-full bg-[var(--fw-green-bg)] flex items-center justify-center mb-[16px]">
                  <CheckCircle2 size={32} className="text-[var(--fw-green)]" />
               </div>
               <h3 className="text-[16px] font-[600] text-[var(--fw-text-primary)] mb-[8px]">Connection Successful!</h3>
               <p className="text-[14px] text-[var(--fw-text-secondary)] font-[500] max-w-[300px] leading-relaxed">
                 Your {integration.name} account is now linked. Initial data sync will run in the background over the next 5-10 minutes.
               </p>
             </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-[24px] py-[16px] border-t border-[var(--fw-border)] bg-[var(--fw-bg-surface)] flex items-center justify-end gap-[12px]">
          {step === 'auth' && (
            <>
              <button onClick={onClose} className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)] transition-colors">Cancel</button>
              <button 
                onClick={handleAuth} 
                className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-white bg-[var(--fw-blue)] hover:bg-[#1E5ABC] transition-all flex items-center gap-[6px] shadow-[var(--fw-shadow-sm)]"
              >
                Continue to Secure Login <ChevronRight size={14} className="opacity-70" />
              </button>
            </>
          )}

          {step === 'select' && (
            <>
              <button onClick={() => setStep('auth')} className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)] transition-colors mr-auto">Back</button>
              <button 
                onClick={handleConnect} 
                disabled={selectedAccounts.size === 0}
                className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-white bg-[var(--fw-text-primary)] hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[var(--fw-shadow-sm)]"
              >
                Sync {selectedAccounts.size} Account{selectedAccounts.size !== 1 ? 's' : ''}
              </button>
            </>
          )}

          {step === 'success' && (
             <button 
              onClick={handleFinish} 
              className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-white bg-[var(--fw-green)] hover:bg-[#178B4A] transition-all shadow-[var(--fw-shadow-sm)]"
             >
               Return to Dashboard
             </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
