import React from 'react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { ShieldAlert, Zap, Info } from 'lucide-react'
import { LineChart as RechartsLineChart, Line as RechartsLine, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const mockClaimTimeline = [
  { month: 'Oct', ToxinFree: 120, DermTested: 80, BarrierRepair: 40, Tinted: 10 },
  { month: 'Nov', ToxinFree: 115, DermTested: 95, BarrierRepair: 55, Tinted: 15 },
  { month: 'Dec', ToxinFree: 110, DermTested: 110, BarrierRepair: 80, Tinted: 25 },
  { month: 'Jan', ToxinFree: 118, DermTested: 130, BarrierRepair: 110, Tinted: 45 },
  { month: 'Feb', ToxinFree: 115, DermTested: 145, BarrierRepair: 135, Tinted: 70 },
  { month: 'Mar', ToxinFree: 125, DermTested: 160, BarrierRepair: 155, Tinted: 110 },
]

export function CompetitorWatchTab() {
  const kpis = MOCK_CONSUMER_INTEL.competitorKPIs

  return (
    <div className="space-y-[24px]">
      {/* Top KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[16px]">
        {[
          { label: 'Competitors Tracked', val: kpis.tracked, color: '#1A1C1E', tip: 'Number of competitor brands being actively monitored for messaging, reviews, and sentiment changes.' },
          { label: 'New Claims Detected', val: kpis.newClaims, color: '#0071E3', tip: 'New marketing claims competitors have started using in the past 30 days that Mamaearth isn\'t currently countering.' },
          { label: 'Pressure Alerts', val: kpis.pressureAlerts, color: '#E2453C', tip: 'Situations where a competitor\'s growing strength directly threatens a Mamaearth category or claim.' },
          { label: 'Overlap Categories', val: kpis.overlapCategories, color: '#F08C00', tip: 'Product areas where Mamaearth and competitors are competing for the same customer.' },
        ].map(k => (
          <div key={k.label} className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px_20px] shadow-sm flex flex-col justify-between min-h-[100px]">
             <div className="flex items-start justify-between gap-[6px] mb-[12px]">
               <span className="text-[13px] text-[#52575C] font-[500] leading-snug">{k.label}</span>
               <TooltipProvider delayDuration={150}>
                 <Tooltip>
                   <TooltipTrigger asChild><Info size={14} className="text-[#9AA0A6] cursor-help outline-none flex-shrink-0 mt-[2px]" /></TooltipTrigger>
                   <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">{k.tip}</TooltipContent>
                 </Tooltip>
               </TooltipProvider>
             </div>
             {k.label === 'Pressure Alerts' ? (
               <div className="mt-auto">
                 <span className="inline-flex items-center px-[8px] py-[3px] rounded-[6px] text-[13px] font-[600] tracking-[0.01em] bg-[#FFF3E0] text-[#F08C00] border border-[#FFCC80]">
                   {k.val} — Review
                 </span>
               </div>
             ) : (
               <span className="text-[32px] font-[700] leading-none tracking-tight mt-auto" style={{ color: k.color }}>{k.val}</span>
             )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
        {/* Left: Competitor Feed */}
        <div className="lg:col-span-2 space-y-[16px]">
          <div className="mb-[12px]">
            <h3 className="text-[15px] font-[600] text-[#1A1C1E] flex items-center gap-[6px]">
              <ShieldAlert size={16} className="text-[#E2453C]" /> Competitor Activity Alerts
            </h3>
            <p className="text-[13px] text-[#52575C] mt-[4px]">Recent moves by competitors that could affect Mamaearth's market position. Sorted by urgency.</p>
          </div>
          <div className="space-y-[12px]">
            {[
              { sev: 'CRITICAL', cat: 'CLAIM SHIFT', msg: 'Minimalist is gaining traction around barrier repair and dermatologist-backed credibility.', cta: 'Compare Claims', color: '#E2453C', bg: '#FDECEA' },
              { sev: 'REVIEW', cat: 'CATEGORY MOVE', msg: 'Lakmé and sunscreen-focused brands are increasing tinted sunscreen language.', cta: 'View Trend', color: '#F08C00', bg: '#FFF3E0' },
              { sev: 'GROWTH', cat: 'WHITE SPACE DEFENSIBILITY', msg: 'Sensitive-skin baby care remains weakly owned across tracked competitors.', cta: 'Explore Gap', color: '#7C3AED', bg: '#F5F3FF' },
            ].map((feed, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[12px]" style={{ borderLeft: `3px solid ${feed.color}` }}>
                <div className="flex items-center gap-[8px]">
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none cursor-help" style={{ backgroundColor: feed.bg, color: feed.color, border: `1px solid ${feed.color}40` }}>
                          {feed.sev}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">
                        {feed.sev === 'CRITICAL' ? 'Requires prompt attention — a competitor is gaining significant ground in an area that matters to Mamaearth.' : feed.sev === 'REVIEW' ? 'A shift worth monitoring — not urgent yet but could develop into a competitive threat.' : 'An unowned opportunity that a competitor hasn\'t fully claimed — window to move first.'}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <span className="text-[#DDE1E9] text-[10px]">·</span>
                  <span className="text-[10px] font-semibold text-[#9AA0A6] uppercase tracking-[0.07em]">{feed.cat}</span>
                </div>
                <h4 className="text-[14px] font-[500] text-[#1A1C1E]">{feed.msg}</h4>
                <div className="flex justify-end mt-[4px]">
                  <button className="text-[12px] font-[600] text-[var(--fw-green)] hover:text-[#1e9c5a] transition-colors">{feed.cta} &rarr;</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Leaderboard */}
        <div className="space-y-[16px] flex flex-col pt-[50px]">
          <div className="mt-[-42px] mb-[10px]">
            <h3 className="text-[15px] font-[600] text-[#1A1C1E]">Competitors to Watch</h3>
            <p className="text-[12px] text-[#52575C] mt-[2px]">Ranked by how much competitive pressure each brand is currently placing on Mamaearth.</p>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FB]">
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">Competitor</th>
                  <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                    <div className="flex items-center gap-[4px]">
                      THREAT
                      <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">How much competitive risk this brand poses to Mamaearth right now. High = they are gaining in areas where you compete directly.</TooltipContent></Tooltip></TooltipProvider>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px] text-[#1A1C1E]">
                {MOCK_CONSUMER_INTEL.competitors.map((c, i) => (
                  <tr key={i} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FB]">
                    <td className="p-[12px_16px]">
                      <div className="font-[600]">{c.name}</div>
                      <div className="text-[11px] text-[#52575C] mt-[2px]">{c.strength}</div>
                    </td>
                    <td className="p-[12px_16px]">
                       <span className={cn("px-[8px] py-[3px] rounded-[4px] text-[10px] font-[700] uppercase border", 
                          c.threat === 'High' ? 'bg-[#FDECEA] text-[#E2453C] border-[#F5B7B1]' : 
                          c.threat === 'Med' ? 'bg-[#FFF0EB] text-[#F97316] border-[#FFEDD5]' : 'bg-[#F5F7FA] text-[#9AA0A6] border-[#E5E7EB]'
                        )}>
                          {c.threat}
                        </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        {/* Claim Frequency Chart */}
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm h-[360px] flex flex-col">
          <div className="mb-[16px]">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">How often competitors are using these messages</h4>
            <p className="text-[12px] text-[#52575C] mt-[2px]">Tracks how frequently each marketing claim appears across competitor content. A rising line means that claim is getting more popular — and more competitive.</p>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsLineChart data={mockClaimTimeline} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9AA0A6' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9AA0A6' }} axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E5E7EB' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <RechartsLine type="monotone" dataKey="ToxinFree" name="Toxin-Free" stroke="#25C16F" strokeWidth={2} dot={{ r: 3 }} />
                <RechartsLine type="monotone" dataKey="DermTested" name="Derm. Tested" stroke="#0071E3" strokeWidth={2} dot={{ r: 3 }} />
                <RechartsLine type="monotone" dataKey="BarrierRepair" name="Barrier Repair" stroke="#E1306C" strokeWidth={2} dot={{ r: 3 }} />
                <RechartsLine type="monotone" dataKey="Tinted" name="Tinted Sunscreen" stroke="#F08C00" strokeWidth={2} dot={{ r: 3 }} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Where Mamaearth Wins/Loses */}
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm flex flex-col">
           <div className="border-b border-[#E5E7EB] p-[16px]">
             <div className="flex items-center gap-[6px]">
               <h4 className="text-[14px] font-[600] text-[#1A1C1E]">Competitive Benchmarking</h4>
               <TooltipProvider delayDuration={150}>
                 <Tooltip>
                   <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                   <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Based on comparative analysis of customer reviews, social sentiment, and claimed benefits across all tracked competitors.</TooltipContent>
                 </Tooltip>
               </TooltipProvider>
             </div>
           </div>
           <div className="grid grid-cols-2 divide-x divide-[#E5E7EB] flex-1">
             <div className="p-[20px] bg-[#F8F9FB]">
               <h5 className="text-[13px] font-[600] text-[#25C16F] uppercase tracking-[0.05em] mb-[16px]">Our Strengths vs. Competitors</h5>
               <ul className="space-y-[12px]">
                 {MOCK_CONSUMER_INTEL.competitorWinsLoses.wins.map(w => (
                   <li key={w} className="text-[13px] text-[#1A1C1E] font-[500] flex items-start gap-[8px]">
                     <span className="w-[16px] h-[16px] rounded-full bg-[#E8F5EE] text-[#25C16F] flex items-center justify-center text-[10px] flex-shrink-0 mt-[2px]">✓</span> {w}
                   </li>
                 ))}
               </ul>
             </div>
             <div className="p-[20px] bg-[#FFF]">
               <h5 className="text-[13px] font-[600] text-[#E2453C] uppercase tracking-[0.05em] mb-[16px]">Where Competitors Are Pulling Ahead</h5>
               <ul className="space-y-[12px]">
                 {MOCK_CONSUMER_INTEL.competitorWinsLoses.loses.map(l => (
                   <li key={l} className="text-[13px] text-[#52575C] font-[500] flex items-start gap-[8px]">
                     <span className="w-[16px] h-[16px] rounded-full bg-[#FDECEA] text-[#E2453C] flex items-center justify-center text-[10px] flex-shrink-0 mt-[2px]">✕</span> {l}
                   </li>
                 ))}
               </ul>
             </div>
           </div>
        </div>
      </div>
    </div>
  )
}
