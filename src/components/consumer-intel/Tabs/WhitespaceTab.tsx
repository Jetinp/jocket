import React from 'react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { Info, ArrowRight } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

function OpportunityCard({ title, demand, competition, recommendation, recColor }: any) {
  const oppScore = Math.floor((demand + (100 - competition)) / 2)
  
  return (
    <div className="bg-white border text-left border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[16px] relative">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
           <h4 className="text-[15px] font-[600] text-[#1A1C1E] leading-tight mb-[6px]">{title}</h4>
           <div className="flex items-center gap-[6px]">
              <span className={`px-[6px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] border ${recColor} whitespace-nowrap leading-none`}>
                {recommendation}
              </span>
           </div>
        </div>
        <div className="flex flex-col items-end text-right">
           <span className="text-[20px] font-[700] text-[#1A1C1E] leading-none">{oppScore}</span>
           <span className="text-[10px] font-[500] text-[#9AA0A6] uppercase tracking-[0.05em]">Score</span>
        </div>
      </div>
      
      <div className="bg-[#F8F9FB] rounded-[6px] p-[12px] flex flex-col gap-[12px] border border-[#F0F2F5]">
        {/* Demand Bar */}
        <div className="flex flex-col gap-[5px]">
          <div className="flex justify-between items-center text-[10px] font-[600] text-[#52575C] uppercase tracking-[0.05em]">
            <span>Demand</span>
            <span className="text-[#1A1C1E]">{demand}%</span>
          </div>
          <div className="h-[4px] bg-[#E5E7EB] rounded-full overflow-hidden">
            <div className="h-full bg-[var(--fw-green)] rounded-full transition-all duration-500" style={{ width: `${demand}%` }} />
          </div>
        </div>
        {/* Competition Bar */}
        <div className="flex flex-col gap-[5px]">
          <div className="flex justify-between items-center text-[10px] font-[600] text-[#52575C] uppercase tracking-[0.05em]">
            <span>Competition</span>
            <span className="text-[#1A1C1E]">{competition}%</span>
          </div>
          <div className="h-[4px] bg-[#E5E7EB] rounded-full overflow-hidden">
            <div className="h-full bg-[#E2453C] rounded-full transition-all duration-500" style={{ width: `${competition}%` }} />
          </div>
        </div>
        <p className="text-[11px] text-[#52575C] leading-snug pt-[8px] border-t border-[#E5E7EB] mt-[4px]">
          Score derived from <strong className="font-[600] text-[#1A1C1E]">{demand}%</strong> market demand against <strong className="font-[600] text-[#1A1C1E]">{competition}%</strong> current saturation.
        </p>
      </div>
    </div>
  )
}

function JobRow({ job }: any) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col xl:flex-row gap-[16px] xl:items-center justify-between transition-colors hover:border-[#CFD7DF]">
      <div className="flex-1 overflow-hidden">
        <h4 className="text-[14px] font-[600] text-[#1A1C1E] mb-[8px] truncate">{job.title}</h4>
        <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[4px] text-[12px]">
           <span className="text-[#52575C] flex items-center gap-[4px] min-w-fit">
             Trend: <span className="font-[600] text-[#25C16F]">{job.direction}</span>
           </span>
           <span className="text-[#E5E7EB] hidden sm:inline">|</span>
           <span className="text-[#52575C] flex items-center gap-[4px] min-w-fit">
             Rivalry: <span className="font-[500] text-[#F08C00]">{job.ownership}</span>
           </span>
           <span className="text-[#E5E7EB] hidden sm:inline">|</span>
           <span className="text-[#52575C] flex items-center gap-[4px] truncate" title={job.evidence}>
             Signals: <span className="font-[500] text-[#1A1C1E]">{job.evidence}</span>
           </span>
        </div>
      </div>
      
      <div className="xl:min-w-[240px] xl:max-w-[280px] bg-[#F8F9FB] border border-[#F0F2F5] rounded-[6px] p-[10px_12px] flex flex-col justify-center flex-shrink-0">
        <span className="text-[10px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] mb-[2px]">Recommended Action</span>
        <span className="text-[12px] font-[500] text-[#1A1C1E] leading-snug">{job.action}</span>
      </div>
    </div>
  )
}

function SearchBackedCard({ opp }: { opp: any }) {
  return (
    <div className="bg-white border text-left border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[12px]">
      <div>
        <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] mb-[4px] block">Query</span>
        <h4 className="text-[14px] font-[600] text-[#1A1C1E] italic leading-tight">{opp.query}</h4>
      </div>
      <div className="grid grid-cols-2 gap-[12px] py-[12px] border-y border-[#F0F2F5]">
        <div>
           <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] block mb-[2px]">Search Volume</span>
           <span className="text-[13px] font-[600] text-[#25C16F]">{opp.volume}</span>
        </div>
        <div>
           <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] block mb-[2px]">Intent</span>
           <span className="text-[13px] font-[500] text-[#1A1C1E]">{opp.intent}</span>
        </div>
      </div>
      <div className="mt-auto">
        <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] block mb-[4px]">Market Gap</span>
        <span className="text-[13px] font-[500] text-[#1A1C1E]">{opp.gap}</span>
      </div>
    </div>
  )
}

function FastTestAngleCard({ angle }: { angle: any }) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col relative overflow-hidden">
      <div className={`absolute top-0 left-0 bottom-0 w-[4px] ${angle.urgency === 'High' ? 'bg-[#E2453C]' : angle.urgency === 'Medium' ? 'bg-[#F08C00]' : 'bg-[#9AA0A6]'}`} />
      
      <div className="ml-[8px] flex-1 flex flex-col gap-[12px]">
        <div>
          <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] block mb-[4px]">Angle hook</span>
          <h4 className="text-[14px] font-[700] text-[#7C3AED] leading-snug">"{angle.angle}"</h4>
        </div>
        <div>
          <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em] block mb-[2px]">Why it works</span>
          <p className="text-[13px] text-[#52575C] leading-snug">{angle.rationale}</p>
        </div>
        <div className="mt-auto pt-[12px] border-t border-[#F0F2F5] flex justify-between items-center">
           <div className="flex items-center gap-[6px]">
              <span className="text-[10px] font-[700] text-[#9AA0A6] uppercase tracking-[0.05em]">Format</span>
              <span className="text-[12px] font-[500] text-[#1A1C1E] bg-[#F8F9FB] px-[8px] py-[2px] rounded border border-[#E5E7EB]">{angle.format}</span>
           </div>
           <span className={`px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em] border ${angle.urgency === 'High' ? 'text-[#E2453C] bg-[#FDECEA] border-[#FAD2CF]' : angle.urgency === 'Medium' ? 'text-[#F08C00] bg-[#FFF3E0] border-[#FFD08A]' : 'text-[#9AA0A6] bg-[#F5F7FA] border-[#E5E7EB]'}`}>
              {angle.urgency} Priority
           </span>
        </div>
      </div>
    </div>
  )
}

export function WhitespaceTab() {
  return (
    <div className="space-y-[24px]">
      {/* Top summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[16px]">
        {[
          { label: 'Untapped Market Gaps', val: 10, tip: 'Distinct customer needs that are frequently mentioned but poorly addressed by current market leaders.' },
          { label: 'High-confidence Opportunities', val: 4, tip: 'Gaps where high customer demand intersects with very low competitive activity.' },
          { label: 'Search-backed Opportunities', val: 3, tip: 'Needs that show rising search volume on Google, indicating active intent to solve the problem.' },
          { label: 'Fast-test Messaging Angles', val: 6, tip: 'Opportunities that don\'t require new products — you can test them immediately in ad copy.' },
        ].map(k => (
          <div key={k.label} className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px_20px] shadow-sm flex flex-col justify-between h-[100px]">
            <div className="flex items-start justify-between gap-[6px]">
              <span className="text-[13px] text-[#52575C] font-[500] leading-snug">{k.label}</span>
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] cursor-help outline-none flex-shrink-0 mt-[2px]" /></TooltipTrigger>
                  <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">{k.tip}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-[32px] font-[700] leading-none tracking-tight text-[#7C3AED] mt-auto">{k.val}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
        {/* Left: Unmet Jobs */}
        <div className="lg:col-span-2 space-y-[16px]">
          <div className="mb-[12px]">
            <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Untapped Market Gaps</h3>
            <p className="text-[13px] text-[#52575C] mt-[4px]">These are real gaps — customers are expressing these needs in reviews and searches, but no brand has claimed this territory convincingly yet.</p>
          </div>
          <div className="flex flex-col gap-[12px]">
            {MOCK_CONSUMER_INTEL.unmetJobs.map(job => (
              <JobRow key={job.title} job={job} />
            ))}
          </div>
          <button className="text-[13px] font-[600] text-[#7C3AED] hover:text-[#6D28D9] transition-colors py-[4px] flex items-center gap-[4px] group w-fit mt-[4px]">
            View all 10 market gaps <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right: Prioritization Matrix */}
        <div className="space-y-[16px]">
          <div className="mb-[12px]">
            <div className="flex items-center gap-[6px] mb-[4px]">
              <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Opportunity Map: Ranked Priorities</h3>
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                  <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Ranked opportunities based on high customer demand juxtaposed against current market competition levels.</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-[13px] text-[#52575C]">Opportunities that show peak demand and minimum competition represent your immediate "sweet spot".</p>
          </div>
          
          <div className="space-y-[16px]">
            <OpportunityCard 
              title="Tinted Sunscreen" 
              demand={92} 
              competition={15} 
              recommendation="⚡ Immediate Focus" 
              recColor="text-[#25C16F] bg-[#E8F5EE] border-[#A6E3C0]" 
            />
            <OpportunityCard 
              title="Barrier Skincare" 
              demand={78} 
              competition={25} 
              recommendation="⚡ Immediate Focus" 
              recColor="text-[#25C16F] bg-[#E8F5EE] border-[#A6E3C0]" 
            />
            <OpportunityCard 
              title="Hair fall solution" 
              demand={94} 
              competition={88} 
              recommendation="⚖️ Monitor" 
              recColor="text-[#F08C00] bg-[#FFF3E0] border-[#FFD08A]" 
            />
          </div>
        </div>
      </div>

      {/* Search-Backed Opportunities (below main grid) */}
      <div className="space-y-[16px] !mt-[40px]">
        <div className="mb-[12px]">
          <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Search-backed Opportunities</h3>
          <p className="text-[13px] text-[#52575C] mt-[4px]">Needs that show rising search volume on Google, indicating active intent to solve the problem.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {MOCK_CONSUMER_INTEL.searchBackedOpportunities.map((opp, i) => (
             <SearchBackedCard key={i} opp={opp} />
          ))}
        </div>
      </div>

      {/* Fast-test Messaging Angles */}
      <div className="space-y-[16px] !mt-[40px]">
        <div className="mb-[12px]">
          <h3 className="text-[16px] font-[600] text-[#1A1C1E]">Fast-test Messaging Angles</h3>
          <p className="text-[13px] text-[#52575C] mt-[4px]">Opportunities that don't require new products — you can test them immediately in ad copy.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {MOCK_CONSUMER_INTEL.fastTestAngles.map((angle, i) => (
             <FastTestAngleCard key={i} angle={angle} />
          ))}
        </div>
      </div>
    </div>
  )
}
