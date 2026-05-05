import React from 'react'
import { MOCK_CONSUMER_INTEL } from '@/data/mockConsumerIntel'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts'
import { cn } from '@/lib/utils'
import { Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'

function PlatformCard({ data }: any) {
  const score = parseInt(data.sentiment)
  const isScore = !isNaN(score)

  const getTooltip = (name: string) => {
    if (name.includes('Website')) return "Conversations from product review pages on mamaearth.in, Amazon, and Nykaa."
    if (name.includes('Instagram')) return "Mentions, comments, and posts referencing Mamaearth across Instagram."
    if (name.includes('YouTube')) return "Comment sentiment and video engagement signals from Mamaearth-related content."
    return "How often people are searching for Mamaearth and related terms compared to last month."
  }
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[16px] shadow-sm flex flex-col gap-[8px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[6px]">
          <h4 className="text-[14px] font-[600] text-[#1A1C1E]">{data.name}</h4>
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
              <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">{getTooltip(data.name)}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        {isScore ? (
          <ScoreBadge score={score} />
        ) : (
          <span className="text-[11px] font-[600] bg-[#F5F7FA] text-[#52575C] px-[8px] py-[2px] rounded-full border border-[#E5E7EB]">
            Interest: {data.sentiment} {data.sentiment.includes('Rising') ? '↑' : ''}
          </span>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-[12px] text-[#9AA0A6] uppercase tracking-[0.05em] font-[600]">Volume</span>
        <span className="text-[18px] font-[600] text-[#1A1C1E]">{data.volume}</span>
      </div>
      <div className="mt-auto border-t border-[#F0F2F5] pt-[8px]">
        <span className="text-[12px] text-[#52575C]">Top theme: <strong className="text-[#1A1C1E]">{data.topTheme}</strong></span>
      </div>
    </div>
  )
}

const mockDivergenceData = [
  { metric: 'Trust', Web: 65, Insta: 88, YT: 75, Search: 60 },
  { metric: 'Efficacy', Web: 72, Insta: 65, YT: 85, Search: 55 },
  { metric: 'Texture', Web: 45, Insta: 82, YT: 68, Search: 40 },
  { metric: 'Value', Web: 85, Insta: 70, YT: 72, Search: 88 },
  { metric: 'Identity', Web: 55, Insta: 92, YT: 60, Search: 45 },
]

export function PlatformSignalsTab() {
  return (
    <div className="space-y-[24px]">
      {/* Top summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
        {MOCK_CONSUMER_INTEL.platformSummary.map(ps => (
          <PlatformCard key={ps.name} data={ps} />
        ))}
      </div>

      {/* Main comparison section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm text-[#1A1C1E]">
          <h4 className="text-[14px] font-[600] border-b border-[#E5E7EB] pb-[10px] mb-[12px]">Key patterns detected on Website Reviews:</h4>
          <ul className="space-y-[8px] text-[13px] text-[#52575C]">
            <li>• Most specific complaints around pump mechanics and residue</li>
            <li>• Strongest product efficacy language tied to long-term usage (30+ days)</li>
          </ul>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm text-[#1A1C1E]">
          <h4 className="text-[14px] font-[600] border-b border-[#E5E7EB] pb-[10px] mb-[12px]">Key patterns detected on Instagram:</h4>
          <ul className="space-y-[8px] text-[13px] text-[#52575C]">
            <li>• Strongest visual/desirability cues focusing on immediate "glow"</li>
            <li>• Influencer-style language masking functional critiques</li>
          </ul>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm text-[#1A1C1E]">
          <h4 className="text-[14px] font-[600] border-b border-[#E5E7EB] pb-[10px] mb-[12px]">Key patterns detected on YouTube:</h4>
          <ul className="space-y-[8px] text-[13px] text-[#52575C]">
            <li>• Routine and tutorial-driven feedback</li>
            <li>• Before/after claims carry heaviest trust weighting</li>
          </ul>
        </div>
        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm text-[#1A1C1E]">
          <h4 className="text-[14px] font-[600] border-b border-[#E5E7EB] pb-[10px] mb-[12px]">Key patterns detected on Search Trends:</h4>
          <ul className="space-y-[8px] text-[13px] text-[#52575C]">
            <li>• Rising intent phrases matching chemical-free replacements</li>
            <li>• Seasonal demand shifts capturing early summer UV awareness</li>
          </ul>
        </div>
      </div>

      {/* Narrative Matrix */}
      <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden shadow-sm">
        <div className="p-[16px] border-b border-[#E5E7EB] bg-[#F8F9FB]">
          <div className="flex items-center gap-[6px] mb-[4px]">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">What people say about us — by platform</h4>
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">Use this to tailor your message for each channel. Don't run the same ad creative everywhere.</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <p className="text-[12px] text-[#52575C]">The same topic can be discussed very differently depending on the platform. This table shows how each issue is perceived and what action it suggests.</p>
        </div>
        <div className="overflow-x-auto overflow-visible">
          <table className="w-full text-left border-collapse min-w-[800px] overflow-visible">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-white">
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[15%]">Theme</th>
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[17%]">
                  <div className="flex items-center gap-[4px]">
                    WEBSITE REVIEWS
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">What customers write in product reviews.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                </th>
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[17%]">
                  <div className="flex items-center gap-[4px]">
                    INSTAGRAM
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">How this topic shows up in comments and captions.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                </th>
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[17%]">
                  <div className="flex items-center gap-[4px]">
                    YOUTUBE
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">How creators and commenters discuss this topic.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                </th>
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[17%]">
                  <div className="flex items-center gap-[4px]">
                    SEARCH
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">What people type into Google related to this topic.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                </th>
                <th className="p-[12px_16px] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em] w-[17%]">
                  <div className="flex items-center gap-[4px]">
                    MEANING
                    <TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger asChild><Info size={12} className="cursor-help" /></TooltipTrigger><TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[8px_12px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] font-normal normal-case tracking-normal">What this pattern tells you and what to do about it.</TooltipContent></Tooltip></TooltipProvider>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px] text-[#1A1C1E]">
              {MOCK_CONSUMER_INTEL.narrativeMatrix.map((row, i) => (
                <tr key={i} className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-[12px_16px] font-[600] capitalize">{row.theme}</td>
                  <td className="p-[12px_16px] text-[#52575C]">{row.web}</td>
                  <td className="p-[12px_16px] text-[#52575C]">{row.insta}</td>
                  <td className="p-[12px_16px] text-[#52575C]">{row.yt}</td>
                  <td className="p-[12px_16px] text-[#52575C]">{row.search}</td>
                  <td className="p-[12px_16px] font-[500] text-[#25C16F]">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Divergence Chart */}
      <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm h-[360px] flex flex-col">
          <div className="flex items-center gap-[6px] mb-[4px]">
            <h4 className="text-[14px] font-[600] text-[#1A1C1E]">How differently we're perceived across platforms</h4>
            <TooltipProvider delayDuration={150}>
              <Tooltip>
                <TooltipTrigger asChild><Info size={13} className="text-[#9AA0A6] cursor-help outline-none" /></TooltipTrigger>
                <TooltipContent className="bg-white text-[#1A1C1E] text-[12px] p-[10px] max-w-[240px] border border-[#E5E7EB] shadow-[var(--fw-shadow-sm)] leading-relaxed font-normal">If Trust scores are very high on YouTube but low on Website Reviews, your video content is building trust but your product page isn't delivering on the promise.</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <p className="text-[12px] text-[#52575C] mb-[16px]">Each cluster of bars shows how customers on different platforms rate the same dimension. Big gaps between bars = your message needs platform-specific tweaks.</p>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDivergenceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
                <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#9AA0A6' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9AA0A6' }} axisLine={false} tickLine={false} />
                <RechartsTooltip cursor={{fill: '#F5F7FA'}} contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E5E7EB' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="Web" fill="#0071E3" radius={[2, 2, 0, 0]} barSize={12} />
                <Bar dataKey="Insta" fill="#E1306C" radius={[2, 2, 0, 0]} barSize={12} />
                <Bar dataKey="YT" fill="#FF0000" radius={[2, 2, 0, 0]} barSize={12} />
                <Bar dataKey="Search" fill="#25C16F" radius={[2, 2, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  )
}
