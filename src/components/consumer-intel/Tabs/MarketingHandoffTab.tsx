import React from 'react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { CheckCircle2, Megaphone, PenTool, AlertCircle, Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'
import { cn } from '@/lib/utils'

export function MarketingHandoffTab() {
  return (
    <div className="space-y-[32px]">
      {/* Top row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
        {[
          { label: 'Ready-to-Test Angles', val: 8, icon: Megaphone, color: '#25C16F', bg: '#E8F5EE' },
          { label: 'Existing Ad Fixes', val: 5, icon: PenTool, color: '#F08C00', bg: '#FFF3E0' },
          { label: 'Landing Page Updates Suggested', val: 3, icon: CheckCircle2, color: '#7C3AED', bg: '#F5F3FF' },
        ].map(k => (
          <div key={k.label} className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[13px] text-[#52575C] font-[500] mb-[4px]">{k.label}</span>
              <span className="text-[28px] font-[700] text-[#1A1C1E] leading-none">{k.val}</span>
            </div>
            <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center" style={{ backgroundColor: k.bg, color: k.color }}>
              <k.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* A. Insight-to-action queue */}
      <div className="space-y-[16px]">
        <div className="mb-[12px]">
          <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Insight-to-Action Queue</h3>
          <p className="text-[13px] text-[#52575C] mt-[4px]">Customer signals mapped directly to marketing actions. Approve these to send them to your campaign manager.</p>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FB]">
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[25%]">
                    <div className="flex items-center gap-[4px]">
                      INSIGHT
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">What the data tells us.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                  </th>
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[20%]">
                    <div className="flex items-center gap-[4px]">
                      IMPACT
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">The business value of taking this action.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                  </th>
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[20%]">
                    <div className="flex items-center gap-[4px]">
                      ACTION
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">What we should do about it.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                  </th>
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[15%]">
                    <div className="flex items-center gap-[4px]">
                      PRIORITY
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">How urgently this needs to be addressed.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px] text-[#1A1C1E]">
                {MOCK_CONSUMER_INTEL.marketingHandoffQueue.map((row, i) => {
                  const p = i === 0 ? 'Critical' : i === 1 ? 'High' : 'Med';
                  return (
                    <tr key={i} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FB]">
                      <td className="p-[12px_16px] font-[500] leading-snug">{row.insight}</td>
                      <td className="p-[12px_16px] text-[#E2453C] font-[500]">{row.matters}</td>
                      <td className="p-[12px_16px] font-[600] text-[#1A1C1E]">{row.action}</td>
                      <td className="p-[12px_16px]">
                        <span className={cn("px-[8px] py-[3px] rounded-[4px] text-[10px] font-[700] uppercase border",
                          p === 'Critical' ? 'bg-[#FDECEA] text-[#E2453C] border-[#F5B7B1]' : 
                          p === 'High' ? 'bg-[#FFF0EB] text-[#F97316] border-[#FFEDD5]' : 'bg-[#F5F7FA] text-[#9AA0A6] border-[#E5E7EB]'
                        )}>
                          {p}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] items-start">
        {/* B. New ad candidates */}
        <div className="space-y-[16px]">
          <h3 className="text-[16px] font-[600] text-[#1A1C1E]">New Ad Candidates</h3>
          <div className="space-y-[12px]">
            {MOCK_CONSUMER_INTEL.newAdCandidates.map((ad, idx) => (
              <div key={idx} className="bg-white border text-left border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[12px]">
                <div className="flex justify-between items-start gap-[12px]">
                  <h4 className="text-[15px] font-[600] text-[#1A1C1E] leading-snug">{ad.hook}</h4>
                  <ScoreBadge score={92 - (idx * 4)} />
                </div>
                <div className="grid grid-cols-2 gap-[12px] bg-[#F8F9FB] p-[12px] rounded-[6px] border border-[#F0F2F5]">
                  <div>
                    <div className="flex items-center gap-[4px] mb-[2px]">
                      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block">Insight alignment</span>
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="text-[#9AA0A6] cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">The specific consumer frustration or desire this ad is designed to address.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                    <span className="text-[13px] text-[#1A1C1E] font-[500] leading-tight">{ad.signal}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[2px]">Target Audience</span>
                    <span className="text-[13px] text-[#1A1C1E] font-[500] leading-tight">{ad.audience}</span>
                  </div>
                </div>
                <div className="border-t border-[#F0F2F5] pt-[8px] flex items-center justify-between">
                  <div className="flex items-center gap-[4px]">
                    <span className="text-[12px] text-[#52575C]">Predicted lift: <strong className="text-[#25C16F]">{ad.outcome}</strong></span>
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">The estimated performance improvement based on current signal strength.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                  <button className="text-[12px] font-[600] text-white bg-[var(--fw-green)] hover:bg-[#1e9c5a] px-[12px] py-[6px] rounded-[4px] transition-colors">Send to Performance</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* C. Existing ad optimization briefs */}
        <div className="space-y-[16px]">
          <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Existing Ad Optimizations</h3>
          <div className="space-y-[12px]">
            {MOCK_CONSUMER_INTEL.existingAdBriefs.map((brief, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm flex flex-col">
                <div className="p-[16px] bg-[#F8F9FB] border-b border-[#E5E7EB] flex items-center justify-between">
                  <h4 className="text-[14px] font-[600] text-[#1A1C1E]">{brief.adName}</h4>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-[4px] mb-[4px]">
                      <span className="text-[10px] font-[600] text-[#9AA0A6] uppercase">Intel Alignment</span>
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={10} className="text-[#9AA0A6] cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal text-left">How well this active campaign matches current consumer sentiment and search trends.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                    {idx === 0 ? (
                       <span className="px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] bg-[#FFF0EB] text-[#F97316] border border-[#FFEDD5]">Medium</span>
                    ) : idx === 1 ? (
                       <span className="px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] bg-[#E8F5EE] text-[#25C16F] border border-[#A6E3C0]">High</span>
                    ) : (
                       <span className="px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] bg-[#FDECEA] text-[#E2453C] border border-[#F5B7B1]">Low</span>
                    )}
                  </div>
                </div>
                <div className="p-[16px] space-y-[16px]">
                  <div>
                    <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[4px]">Consumer Signal Flag</span>
                    <span className="text-[13px] text-[#E2453C] font-[500] bg-[#FDECEA] px-[8px] py-[2px] rounded-[4px]">{brief.signal}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-[16px]">
                     <div className="border border-[#A6E3C0] bg-[#E8F5EE] rounded-[6px] p-[10px]">
                        <span className="text-[11px] font-[700] text-[#25C16F] uppercase block mb-[4px]">Keep</span>
                        <span className="text-[13px] text-[#1A1C1E] font-[500] leading-tight">{brief.keep}</span>
                     </div>
                     <div className="border border-[#F5A8A4] bg-[#FDECEA] rounded-[6px] p-[10px]">
                        <span className="text-[11px] font-[700] text-[#E2453C] uppercase block mb-[4px]">Remove</span>
                        <span className="text-[13px] text-[#1A1C1E] font-[500] leading-tight">{brief.remove}</span>
                     </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[4px]">Test Next</span>
                    <span className="text-[14px] font-[600] text-[#7C3AED] leading-snug">{brief.testNext}</span>
                  </div>
                   <button className="w-full text-[12px] font-[600] text-white bg-[var(--fw-green)] hover:bg-[#1e9c5a] px-[12px] py-[8px] rounded-[4px] transition-colors mt-[4px]">Attach to Campaign</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
