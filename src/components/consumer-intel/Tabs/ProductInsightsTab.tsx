import React from 'react'
import { Filter, Info } from 'lucide-react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { cn } from '@/lib/utils'
import { ScoreBadge, TrendBadge } from '@/components/ui/ScoreBadge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

function FilterSelect({ label, options }: { label: string, options: string[] }) {
  return (
    <div className="flex flex-col gap-[4px]">
      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">{label}</span>
      <select className="bg-white border border-[#E5E7EB] rounded-[6px] text-[13px] font-[500] text-[#1A1C1E] h-[32px] px-[8px] outline-none focus:border-[var(--fw-green)] focus:ring-[2px] focus:ring-[var(--fw-green-bg)] cursor-pointer app-appearance-none">
        {options.map(opt => <option key={opt}>{opt}</option>)}
      </select>
    </div>
  )
}

function AspectBreakdownCard({ aspect }: { aspect: any }) {
  const { score, name, distribution, mentions } = aspect;
  return (
    <div className="bg-[#F8F9FB] border border-[#E5E7EB] rounded-[8px] p-[12px] flex flex-col gap-[10px] shadow-sm">
      <div className="flex items-center justify-between">
        <h5 className="text-[13px] font-[600] text-[#1A1C1E]">{name}</h5>
        <ScoreBadge score={score} />
      </div>
      <div className="flex items-center gap-[6px] text-[11px] font-[500]">
        <div className="flex items-center gap-[4px] text-[#25C16F] bg-white border border-[#E5E7EB] rounded-[4px] px-[6px] py-[2px] shadow-[var(--fw-shadow-sm)]">
          <span className="font-[700]">{distribution.pos}%</span> Pos
        </div>
        <div className="flex items-center gap-[4px] text-[#9AA0A6] bg-white border border-[#E5E7EB] rounded-[4px] px-[6px] py-[2px] shadow-[var(--fw-shadow-sm)]">
          <span className="font-[700]">{distribution.neu}%</span> Neu
        </div>
        <div className="flex items-center gap-[4px] text-[#E2453C] bg-white border border-[#E5E7EB] rounded-[4px] px-[6px] py-[2px] shadow-[var(--fw-shadow-sm)]">
          <span className="font-[700]">{distribution.neg}%</span> Neg
        </div>
        <span className="text-[#9AA0A6] ml-auto font-[400] text-[10px] tracking-[0.05em] uppercase">{mentions} signals</span>
      </div>
    </div>
  )
}

export function ProductInsightsTab() {
  const summary = MOCK_CONSUMER_INTEL.productTabSummary
  
  return (
    <div className="space-y-[24px]">
      {/* Filters Row */}
      <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-wrap gap-[16px] items-end">
        <div className="flex items-center gap-[6px] text-[#1A1C1E] font-[600] text-[13px] mr-[8px]">
          <Filter size={16} /> Filters
        </div>
        <FilterSelect label="Date Range" options={['Last 30 Days', 'Last 7 Days', 'This Quarter']} />
        <FilterSelect label="Product Range" options={MOCK_CONSUMER_INTEL.productRanges} />
        <FilterSelect label="Consumer Cohort" options={['All Cohorts', 'Ingredient-aware premium buyers', 'Millennial moms', 'Value-driven Tier 2 shoppers', 'Sensitive-skin seekers', 'Hair-fall solution seekers', 'Daily sunscreen adopters']} />
        <FilterSelect label="Platform" options={['All Platforms', ...MOCK_CONSUMER_INTEL.platforms]} />
        <FilterSelect label="Sentiment" options={['Any', 'Positive', 'Neutral', 'Negative']} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
        
        {/* Left Column 65% */}
        <div className="lg:col-span-2 space-y-[24px]">
          {/* Summary Card */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm">
            <div className="flex items-center justify-between mb-[16px]">
              <h3 className="text-[18px] font-[600] text-[#1A1C1E]">{summary.range}</h3>
              <div className="flex items-center gap-[8px]">
                <span className="text-[12px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Sentiment:</span>
                <ScoreBadge score={78} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
              <div>
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] block">Why they buy this</span>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none mt-[-1px]" /></TooltipTrigger>
                      <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">The main task or goal customers are trying to accomplish when they buy this product. Based on review language analysis.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-[14px] text-[#1A1C1E] font-[500]">{summary.primaryJob}</p>
              </div>
              <div>
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] block">What draws customers in</span>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none mt-[-1px]" /></TooltipTrigger>
                      <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">The single most compelling reason customers choose this product over alternatives.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-[14px] text-[#1A1C1E] font-[500]">{summary.strongestPull}</p>
              </div>
              <div>
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] block">What frustrates them about alternatives</span>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none mt-[-1px]" /></TooltipTrigger>
                      <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">The biggest complaint about rival products that pushes customers toward Mamaearth.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-[14px] text-[#1A1C1E] font-[500]">{summary.mainPush}</p>
              </div>
              <div>
                <div className="flex items-center gap-[6px] mb-[4px]">
                  <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] block">Most common complaint</span>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none mt-[-1px]" /></TooltipTrigger>
                      <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">The issue mentioned most frequently in negative reviews and social posts for this range.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-[14px] text-[#E2453C] font-[500]">{summary.mainComplaint}</p>
              </div>
            </div>
          </div>

          {/* Theme Table */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
            <div className="p-[16px] border-b border-[#E5E7EB] bg-[#F8F9FB]">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Theme Breakdown</h4>
                  <p className="text-[12px] text-[#52575C] mt-[2px]">The main topics customers are discussing about this product range, ranked by how much they're talking about them.</p>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto overflow-visible">
              <table className="w-full text-left border-collapse min-w-[600px] overflow-visible">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-white">
                    <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                      <div className="flex items-center gap-[4px]">
                        THEME
                        <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)]">The topic or product quality customers are discussing.</TooltipContent></Tooltip></TooltipProvider>
                      </div>
                    </th>
                    <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                      <div className="flex items-center gap-[4px]">
                        VOLUME
                        <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)]">How often this theme appears in customer conversations. High = many mentions.</TooltipContent></Tooltip></TooltipProvider>
                      </div>
                    </th>
                    <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                      <div className="flex items-center gap-[4px]">
                        SENTIMENT
                        <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)]">How positively or negatively customers feel about this theme.</TooltipContent></Tooltip></TooltipProvider>
                      </div>
                    </th>
                    <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                      <div className="flex items-center gap-[4px]">
                        PLATFORMS
                        <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)]">Where this theme is being discussed most.</TooltipContent></Tooltip></TooltipProvider>
                      </div>
                    </th>
                    <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                      <div className="flex items-center gap-[4px]">
                        MOMENTUM
                        <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)]">Whether this theme is growing, staying flat, or declining in conversation volume.</TooltipContent></Tooltip></TooltipProvider>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[13px] text-[#1A1C1E]">
                  {MOCK_CONSUMER_INTEL.themeBreakdowns.map((row, i) => (
                    <tr key={i} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FB] transition-colors">
                      <td className="p-[12px_16px] font-[500]">{row.theme}</td>
                      <td className="p-[12px_16px]">
                        <span className={cn("px-[8px] py-[2px] rounded-[4px] text-[10px] font-[700] uppercase tracking-[0.05em]", 
                          row.volume === 'High' ? 'bg-[#FFF0EB] text-[#F97316] border border-[#FFEDD5]' : 
                          row.volume === 'Med' ? 'bg-[#FFF9CC] text-[#D97706] border border-[#FDE68A]' : 'bg-[#F5F7FA] text-[#9AA0A6] border border-[#E5E7EB]'
                        )}>
                          {row.volume}
                        </span>
                      </td>
                      <td className="p-[12px_16px]">
                        <ScoreBadge score={row.sentiment} />
                      </td>
                      <td className="p-[12px_16px] text-[#52575C]">{row.platforms}</td>
                      <td className="p-[12px_16px] font-[500]">
                        <TrendBadge direction={row.momentum} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Usage Patterns */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Common Usage Patterns</h4>
            <p className="text-[12px] text-[#52575C] mt-[2px] mb-[12px]">Real patterns in how customers describe using this product — pulled from reviews and social posts.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              {summary.usagePatterns.map((pat, idx) => (
                <div key={idx} className="flex items-start gap-[8px] bg-[#F8F9FB] p-[10px_12px] rounded-[6px] border border-[#F0F2F5]">
                  <span className="w-[4px] h-[4px] bg-[#7C3AED] rounded-full mt-[7px] flex-shrink-0" />
                  <span className="text-[13px] text-[#52575C] leading-snug">{pat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column 35% */}
        <div className="space-y-[24px]">
          {/* Aspect Sentiment */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm">
            <div className="flex items-center gap-[6px]">
              <h4 className="text-[14px] font-[600] text-[#1A1C1E]">How customers rate each quality</h4>
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                  <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Each bar reflects how satisfied customers are with that specific product quality. Under 60 = area to improve.</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-[12px] text-[#52575C] mt-[2px] mb-[16px]">Calculated directly from the positive, neutral, and negative sentiment distribution of raw customer signals.</p>
            <div className="grid grid-cols-1 gap-[10px]">
              {MOCK_CONSUMER_INTEL.aspectSentiments.map(a => (
                <AspectBreakdownCard key={a.name} aspect={a} />
              ))}
            </div>
          </div>

          {/* Push vs Pull */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
             <div className="grid grid-cols-2 divide-x divide-[#E5E7EB]">
               <div className="p-[16px] bg-[#F8F9FB]">
                <div className="flex items-center gap-[6px] mb-[10px]">
                   <h5 className="text-[11px] font-[600] text-[#E2453C] uppercase tracking-[0.05em] leading-tight flex-1">Why they left other products</h5>
                   <TooltipProvider delayDuration={150}>
                     <Tooltip>
                       <TooltipTrigger asChild><Info size={13} className="text-[#E2453C]/70 cursor-help outline-none flex-shrink-0" /></TooltipTrigger>
                       <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal text-left normal-case">Frustrations with competitor or traditional products that made customers look for something better.</TooltipContent>
                     </Tooltip>
                   </TooltipProvider>
                 </div>
                 <ul className="space-y-[8px]">
                   {MOCK_CONSUMER_INTEL.pushPull.push.map(p => (
                     <li key={p} className="text-[12px] text-[#52575C] leading-tight flex items-start gap-1.5"><span className="text-[#E2453C] mt-[-1px] font-[700]">&middot;</span> {p}</li>
                   ))}
                 </ul>
               </div>
               <div className="p-[16px] bg-white">
                 <div className="flex items-center gap-[6px] mb-[10px]">
                   <h5 className="text-[11px] font-[600] text-[#25C16F] uppercase tracking-[0.05em] leading-tight flex-1">Why they chose Mamaearth</h5>
                   <TooltipProvider delayDuration={150}>
                     <Tooltip>
                       <TooltipTrigger asChild><Info size={13} className="text-[#25C16F]/70 cursor-help outline-none flex-shrink-0" /></TooltipTrigger>
                       <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal text-left normal-case">The specific Mamaearth qualities that made customers switch.</TooltipContent>
                     </Tooltip>
                   </TooltipProvider>
                 </div>
                 <ul className="space-y-[8px]">
                   {MOCK_CONSUMER_INTEL.pushPull.pull.map(p => (
                     <li key={p} className="text-[12px] text-[#52575C] leading-tight flex items-start gap-1.5"><span className="text-[#25C16F] mt-[-1px] font-[700]">&middot;</span> {p}</li>
                   ))}
                 </ul>
               </div>
             </div>
          </div>

          {/* Emotional Jobs */}
          <div className="bg-[#1A1C1E] border border-[#1A1C1E] rounded-[8px] p-[20px] shadow-sm text-white">
            <div className="flex items-center justify-between mb-[4px]">
              <h4 className="text-[14px] font-[600] text-white">How this product makes them feel</h4>
              <TooltipProvider delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] hover:text-white cursor-help outline-none transition-colors" /></TooltipTrigger>
                  <TooltipContent className="bg-[#2D3135] text-white text-[12px] p-[10px] max-w-[240px] border border-[#3A3F45] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">These are the deeper feelings customers express when they talk about this product. Use these in brand storytelling and ad copy.</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-[12px] text-[#9AA0A6] mb-[16px]">Beyond the practical benefit — the emotional identity customers associate with using this product.</p>
            <div className="flex flex-col gap-[10px]">
              {MOCK_CONSUMER_INTEL.pushPull.emotional.map((emo, idx) => (
                <div key={idx} className="bg-[#2D3135] border border-[#3A3F45] rounded-[6px] p-[10px_12px]">
                   <span className="text-[13px] text-[#DDE1E9] leading-snug">"{emo}"</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
