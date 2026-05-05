import React, { useState } from 'react'
import { ChevronDown, Clock, Undo2, Info, Pencil, TrendingUp, Target, Zap } from 'lucide-react'
import { Insight, Severity } from '@/types'
import { cn, formatTimeAgo } from '@/lib/utils'
import { ActionModal } from './ActionModal'
import { useActionContext } from '@/context/ActionContext'
import { mapCategoryToTab } from '@/pages/InsightsFeed'

interface InsightCardProps {
  insight: Insight
  rank?: number
  isFeatured?: boolean
  onAction?: (insightId: string) => void
  onSnooze?: (insightId: string) => void
  onIgnore?: (insightId: string, reason: string) => void
}

function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === 'RED') {
    return (
      <div className="bg-[#FDECEA] text-[#E2453C] border border-[#F5A8A4] text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none">
        CRITICAL
      </div>
    )
  }
  if (severity === 'AMBER') {
    return (
      <div className="bg-[#FFF3E0] text-[#F08C00] border border-[#FFD08A] text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none">
        REVIEW
      </div>
    )
  }
  return (
    <div className="bg-[#F5F3FF] text-[#7C3AED] border border-[#C4B5FD] text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none">
      GROWTH
    </div>
  )
}

export function InsightCard({ insight, isFeatured = false, onAction, onSnooze, onIgnore }: InsightCardProps) {
  const { logAction, resolvedCards, actionLogs } = useActionContext()
  const [expanded, setExpanded] = useState(isFeatured)
  const [showActionModal, setShowActionModal] = useState(false)
  const [isExplainerOpen, setIsExplainerOpen] = useState(false)

  const isResolved = resolvedCards.includes(insight.id)
  const isRolledBack = React.useMemo(() => {
    return actionLogs?.some(log => log.originalInsight === insight.headline && log.status === 'rolled_back')
  }, [actionLogs, insight.headline])

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowActionModal(true)
  }

  const handleConfirmAction = () => {
    logAction(insight.id, insight.recommendation.actionLabel, insight.headline)
    onAction?.(insight.id)
  }

  // Severity Border Color Map
  let borderLeftColor = 'transparent'
  if (insight.severity === 'RED') {
    borderLeftColor = '#E2453C'
  } else if (insight.severity === 'AMBER') {
    borderLeftColor = '#F08C00'
  } else {
    borderLeftColor = '#7C3AED'
  }

  // Define Bucket colors
  const bucket = mapCategoryToTab(insight.category)
  let bucketColor = '#1A1C1E' // default
  let BucketIcon = ChevronDown
  
  if (bucket === 'creative') {
    bucketColor = '#E2453C'
    BucketIcon = Pencil
  } else if (bucket === 'budget') {
    bucketColor = '#25C16F'
    BucketIcon = TrendingUp
  } else if (bucket === 'audience') {
    bucketColor = '#7C3AED'
    BucketIcon = Target
  } else {
    bucketColor = '#F08C00'
    BucketIcon = Zap
  }

  return (
    <div
      className={cn(
        'transition-all duration-150 relative overflow-hidden bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] shadow-[var(--fw-shadow-sm)] mb-[8px]',
        isResolved && 'opacity-50 saturate-50'
      )}
      style={{ borderLeft: `3px solid ${borderLeftColor}` }}
    >
      <div className="p-[14px_16px] cursor-pointer hover:bg-[var(--fw-bg-hover)] transition-colors" onClick={() => setExpanded(!expanded)}>
        
        {/* Row 1: Badges & Time */}
        <div className="flex items-center gap-[6px] w-full">
          <SeverityBadge severity={insight.severity} />
          {insight.category && (
            <>
              <span className="text-[#DDE1E9] text-[10px]">·</span>
              <span className="text-[10px] font-semibold text-[#9AA0A6] uppercase tracking-[0.07em]">
                {insight.category.replace(/_/g, ' ')}
              </span>
            </>
          )}
          <span className="text-[11px] text-[var(--fw-text-muted)] ml-auto">
            {formatTimeAgo(insight.timestamp)}
          </span>
        </div>

        {/* Row 1.5: Platform & Entity */}
        {(insight.platform || insight.relatedAd || insight.relatedCampaign) && (
          <div className="flex items-center gap-[6px] mt-[10px] mb-[-2px] text-[11px] font-[500] text-[#52575C] overflow-hidden whitespace-nowrap">
            {insight.platform && <span className="text-[#1A1C1E] font-[600]">{insight.platform}</span>}
            {(insight.platform && (insight.relatedCampaign || insight.relatedAd)) && <span className="text-[#DDE1E9]">/</span>}
            {insight.relatedCampaign && <span className="truncate max-w-[160px]" title={insight.relatedCampaign}>{insight.relatedCampaign}</span>}
            {(insight.relatedCampaign && insight.relatedAd) && <span className="text-[#DDE1E9]">-</span>}
            {insight.relatedAd && <span className="truncate max-w-[160px]" title={insight.relatedAd}>{insight.relatedAd}</span>}
          </div>
        )}

        {/* Row 2: Headline */}
        <h3 className={cn(
          'text-[13px] font-[500] text-[var(--fw-text-primary)] my-[6px] leading-snug',
          isResolved && 'line-through text-[var(--fw-text-muted)]'
        )}>
          {insight.headline}
        </h3>

        {/* Row 3: Loss & Recommend texts */}
        <div className="flex items-center gap-1.5 flex-wrap mb-[12px]">
          {insight.dollarImpact > 0 && (
            <>
               <span className={cn('text-[12px] font-[600]', insight.severity === 'RED' ? 'text-[var(--fw-red)]' : 'text-[var(--fw-green)]')}>
                 {insight.severity === 'RED' ? '-' : '+'}${insight.dollarImpact}/day
               </span>
               <span className="text-[12px] text-[var(--fw-text-secondary)]">
                 {insight.severity === 'RED' ? 'missed revenue' : 'opportunity'}
               </span>
            </>
          )}
          <div className="flex items-center gap-1 text-[11px] text-[var(--fw-text-muted)] ml-2">
            <Clock size={12} />
            {insight.timeSensitivity}
          </div>
        </div>

        {/* Row 4: Buttons and Chevron */}
        <div className="flex items-center w-full">
          {!isResolved ? (
            <div className="flex flex-col gap-[6px]">
              <button
                 onClick={handleActionClick}
                 className={cn(
                   "insight-cta w-fit outline-none group/cta",
                   insight.severity === 'RED' ? "insight-cta-critical" : 
                   insight.severity === 'AMBER' ? "insight-cta-review" : "insight-cta-growth"
                 )}
              >
                 <BucketIcon size={16} />
                 <span className="mt-[1px]">{insight.recommendation.actionLabel}</span>
              </button>
              {isRolledBack && (
                <span className="text-[11px] text-[#9AA0A6] font-[500] flex items-center gap-1">
                  <Undo2 size={10} /> Previously rolled back
                </span>
              )}
            </div>
          ) : (
             <div className="text-[12px] font-[600] text-[var(--fw-green)]">
               Executed
             </div>
          )}

          <ChevronDown 
            size={16} 
            className={cn("text-[var(--fw-text-muted)] ml-auto transition-transform duration-200 chevron", expanded && "rotate-180")} 
          />
        </div>
      </div>

      {/* ── Expanded State ── */}
      <div className={cn(
        "bg-[var(--fw-bg-page)] border-t border-[var(--fw-border)] overflow-hidden transition-all duration-300",
        expanded ? "max-h-[800px] opacity-100 p-[16px]" : "max-h-0 opacity-0 p-[0_16px] border-t-0"
      )}>
         <p className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9AA0A6] mb-[4px]">DIAGNOSIS</p>
         <p className="text-[13px] text-[#1A1C1E] leading-[1.6] font-[400] whitespace-pre-line">{insight.cause}</p>
         
         <div className="border-t border-[#F0F2F5] my-[8px]" />

         <p className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#25C16F] mb-[4px]">RECOMMENDED FIX</p>
         <p className="text-[13px] text-[#1A1C1E] font-[400] leading-[1.6] mb-[12px] whitespace-pre-line">{insight.recommendation.actionDescription}</p>

         {/* Explainer Trigger */}
         <div 
           className="text-[11px] text-[#9AA0A6] flex items-center gap-[4px] cursor-pointer hover:text-[#52575C] transition-colors w-fit select-none"
           onClick={(e) => { e.stopPropagation(); setIsExplainerOpen(!isExplainerOpen); }}
         >
           <Info size={13} />
           How is this calculated?
           <ChevronDown size={13} className={cn("transition-transform duration-200", isExplainerOpen && "rotate-180")} />
         </div>

         {/* Explainer Content */}
         {isExplainerOpen && (
           <div className="bg-[#F8F9FB] border border-[#E5E7EB] rounded-[6px] p-[12px_14px] text-[12px] text-[#52575C] leading-[1.6] mt-[8px]">
             {insight.explainer ? (
               <div className="space-y-[12px]">
                 {insight.explainer.map((paragraph, i) => (
                   <p key={i} className="whitespace-pre-line text-[#1A1C1E]">{paragraph}</p>
                 ))}
               </div>
             ) : (
                <p>Calculation details unavailable.</p>
             )}
           </div>
         )}
      </div>

      <ActionModal
        insight={insight}
        isOpen={showActionModal}
        onClose={() => setShowActionModal(false)}
        onConfirm={handleConfirmAction}
      />
    </div>
  )
}
