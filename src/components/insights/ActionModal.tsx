import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { X, CheckCircle2, ChevronRight, Activity, Cpu, Play, RefreshCw, PenLine } from 'lucide-react'
import { Insight } from '@/types'
import { cn } from '@/lib/utils'

interface ActionModalProps {
  insight: Insight
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export function ActionModal({ insight, isOpen, onClose, onConfirm }: ActionModalProps) {
  const [isSimulating, setIsSimulating] = useState(false)
  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetCap, setBudgetCap] = useState('120')

  if (!isOpen) return null

  const handleConfirm = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
      onConfirm()
      onClose()
    }, 1200)
  }

  const isGoogle = insight.headline.toLowerCase().includes('google')
  const apiLabel = isGoogle ? 'Google Ads API v15' : 'Meta Marketing API v19.0'
  const apiIcon = isGoogle ? <RefreshCw size={16} className="text-[var(--text-primary)]" /> : <Cpu size={16} className="text-[var(--text-primary)]" />
  
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-[24px]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-[560px] bg-[var(--fw-bg-surface)] rounded-[8px] overflow-hidden shadow-[var(--fw-shadow-lg)] border border-[var(--fw-border)] animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-[24px] py-[20px] border-b border-[var(--fw-border)] flex items-center justify-between bg-[var(--fw-bg-surface)]">
          <div className="flex items-center gap-[16px]">
            <div className={cn(
               "w-[40px] h-[40px] rounded-[6px] flex flex-shrink-0 items-center justify-center",
               insight.severity === 'RED' ? 'bg-[var(--fw-red-bg)] text-[var(--fw-red)]' : 
               insight.severity === 'GREEN' ? 'bg-[var(--fw-green-bg)] text-[var(--fw-green)]' :
               'bg-[var(--fw-amber-bg)] text-[var(--fw-amber)]'
            )}>
              <Play size={20} className="ml-0.5" />
            </div>
            <div>
              <h2 className="text-[16px] font-[600] text-[var(--fw-text-primary)] leading-snug">Execute Automated Fix</h2>
              <p className="text-[13px] font-[500] text-[var(--fw-text-secondary)] mt-[2px]">{insight.recommendation.actionLabel}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-[6px] rounded-[6px] hover:bg-[var(--fw-bg-hover)] transition-colors text-[var(--fw-text-muted)] hover:text-[var(--fw-text-primary)] outline-none"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="px-[24px] py-[24px] overflow-y-auto flex-1 space-y-[24px] bg-[var(--fw-bg-surface)]">
          
          {/* API Connection Banner */}
          <div className="p-[16px] rounded-[8px] border border-[var(--fw-border)] bg-[var(--fw-bg-page)] flex flex-col sm:flex-row gap-[16px] sm:items-center justify-between shadow-[var(--fw-shadow-sm)]">
            <div className="flex items-center gap-[12px]">
              <div className="p-[8px] rounded-[6px] bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] shadow-[var(--fw-shadow-sm)]">
                {isGoogle ? <RefreshCw size={16} className="text-[var(--fw-text-secondary)]" /> : <Cpu size={16} className="text-[var(--fw-text-secondary)]" />}
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.06em] font-[600] text-[var(--fw-text-muted)] mb-[2px]">Connection</span>
                <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">{apiLabel}</span>
              </div>
            </div>
            <div className="flex items-center gap-[8px] bg-[var(--fw-bg-surface)] px-[12px] py-[6px] rounded-full border border-[var(--fw-border)] shadow-[var(--fw-shadow-sm)]">
              <span className="w-[6px] h-[6px] rounded-full bg-[var(--fw-green)] animate-pulse" />
              <span className="text-[11px] font-[600] text-[var(--fw-text-primary)]">API Connected</span>
            </div>
          </div>

          {/* Action Breakdown */}
          <div>
            <h3 className="text-[11px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-[0.06em] mb-[12px]">Proposed Changes</h3>
            <div className="space-y-[12px]">
              <div className="p-[16px] rounded-[8px] border border-[var(--fw-border)] bg-[var(--fw-bg-surface)] shadow-[var(--fw-shadow-sm)] flex items-start gap-[12px]">
                <CheckCircle2 size={16} className="text-[var(--fw-green)] mt-[2px] flex-shrink-0" />
                <div>
                  <p className="text-[14px] font-[600] text-[var(--fw-text-primary)]">Apply '{insight.recommendation.actionLabel}'</p>
                  <p className="text-[13px] text-[var(--fw-text-secondary)] leading-relaxed mt-[4px] font-[500]">{insight.recommendation.actionDescription}</p>
                </div>
              </div>
              
              {/* Mock Editable Parameter */}
              {(insight.category === 'budget_pacing' || insight.category === 'creative_fatigue' || insight.category === 'roas_below_target') && (
                <div className="p-[16px] rounded-[8px] border border-[var(--fw-border)] bg-[var(--fw-bg-surface)] shadow-[var(--fw-shadow-sm)] flex items-center justify-between group cursor-text transition-colors hover:border-[var(--fw-green-border)]" onClick={() => setEditingBudget(true)}>
                  <div className="flex items-center gap-[12px]">
                    <PenLine size={16} className="text-[var(--fw-text-muted)] group-hover:text-[var(--fw-text-primary)] transition-colors" />
                    <div className="flex flex-col">
                      <span className="text-[14px] font-[600] text-[var(--fw-text-primary)]">Adjust Daily Budget Cap</span>
                      <span className="text-[12px] text-[var(--fw-text-secondary)] mt-[2px] font-[500]">Control how much spend is diverted</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-[6px]">
                    <span className="text-[14px] font-[600] text-[var(--fw-text-muted)]">$</span>
                    {editingBudget ? (
                      <input 
                        type="number" 
                        value={budgetCap}
                        onChange={(e) => setBudgetCap(e.target.value)}
                        onBlur={() => setEditingBudget(false)}
                        autoFocus
                        className="w-[60px] bg-[var(--fw-bg-page)] border border-[var(--fw-green)] rounded-[4px] py-[4px] px-[8px] text-[14px] font-[600] text-[var(--fw-text-primary)] outline-none focus:ring-2 focus:ring-[var(--fw-green)]/20 text-center tabular-nums"
                      />
                    ) : (
                      <span className="px-[8px] py-[4px] rounded-[4px] bg-[var(--fw-bg-page)] border border-[var(--fw-border)] text-[14px] font-[600] text-[var(--fw-text-primary)] transition-colors tabular-nums">
                        {budgetCap}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Expected Impact */}
          <div className="p-[16px] rounded-[8px] border border-[var(--fw-border)] bg-[var(--fw-bg-page)] flex items-start gap-[12px] relative overflow-hidden shadow-[var(--fw-shadow-sm)]">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--fw-text-secondary)] border-l"></div>
            <Activity size={16} className="text-[var(--fw-text-secondary)] mt-[2px] flex-shrink-0 ml-[4px]" />
            <div>
              <span className="font-[600] text-[var(--fw-text-primary)] block text-[13px] mb-[4px]">Expected Outcome</span>
              <span className="text-[13px] text-[var(--fw-text-secondary)] font-[500]">{insight.recommendation.projectedMetricChange}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-[24px] py-[16px] border-t border-[var(--fw-border)] bg-[var(--fw-bg-page)] flex items-center justify-end gap-[12px] rounded-b-[8px]">
          <button 
            onClick={onClose} 
            disabled={isSimulating} 
            className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[var(--fw-border)]"
          >
            Cancel
          </button>
          <button 
            onClick={handleConfirm} 
            disabled={isSimulating} 
            className="text-[13px] font-[600] px-[16px] py-[8px] rounded-[6px] text-white bg-[var(--fw-text-primary)] hover:bg-black transition-all shadow-[var(--fw-shadow-sm)] min-w-[150px] outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[var(--fw-text-primary)] flex justify-center items-center gap-[6px]"
          >
            {isSimulating ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                Executing...
              </>
            ) : (
              <>
                Approve & Execute
                <ChevronRight size={14} className="ml-[4px] opacity-70" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
