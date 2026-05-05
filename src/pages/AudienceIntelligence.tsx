import React, { useState } from 'react'
import {
  Users,
  Download,
  Plus,
  Info,
  ChevronDown,
  ExternalLink,
  Globe,
  Layers,
  ShoppingCart,
  Mail,
  TrendingUp,
  Zap,
  Target,
  Eye,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { mockAudienceSegments } from '@/data/mockAudience'

type Cohort = { name: string, primaryJob: string, triggers: string[], trustBarrier: string, bestMessage: string, channels: string[] }

const LOCAL_COHORTS: Cohort[] = [
  { name: 'Ingredient-aware premium buyers', primaryJob: 'Ensure safety without compromising efficacy', triggers: ['Toxin-free', 'Dermatologist tested'], trustBarrier: 'Skeptical of "natural washing" advertising', bestMessage: 'Transparency in formulation', channels: ['Website Reviews', 'Instagram'] },
  { name: 'Millennial moms', primaryJob: 'Find safe products for family daily use', triggers: ['Gentle', 'Everyday safe'], trustBarrier: 'Fear of long term chemical exposure', bestMessage: 'Safe for daily use', channels: ['Instagram', 'YouTube'] },
  { name: 'Value-driven Tier 2 shoppers', primaryJob: 'Get maximum benefits for lowest cost', triggers: ['All-in-one', 'Multi-benefit'], trustBarrier: 'Premium price markup', bestMessage: 'Cost effective routine', channels: ['Search', 'YouTube'] },
  { name: 'Sensitive-skin seekers', primaryJob: 'Avoid irritation and breakouts', triggers: ['Hypoallergenic', 'Soothing'], trustBarrier: 'Past experiences of flare-ups', bestMessage: 'Barrier repair focus', channels: ['Reddit', 'Website Reviews'] },
  { name: 'Hair-fall solution seekers', primaryJob: 'Stop acute hair shedding', triggers: ['Root strength', 'Regrowth'], trustBarrier: 'False promises in the past', bestMessage: 'Clinically proven results', channels: ['Search', 'Instagram'] },
  { name: 'Daily sunscreen adopters', primaryJob: 'Protect skin without white cast', triggers: ['No white cast', 'Lightweight'], trustBarrier: 'Greasy texture complaints', bestMessage: 'Invisible finish protection', channels: ['Instagram', 'YouTube'] },
]

export function AudienceIntelligence() {
  const [activeTab, setActiveTab] = useState('All Segments')
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())

  const totalSegments = mockAudienceSegments.length
  const healthySegments = mockAudienceSegments.filter(s => s.roas && s.roas >= 3.0).length
  const overlapSegments = mockAudienceSegments.filter(s => s.overlapRisk === 'HIGH' || s.overlapRisk === 'Medium').length

  const tabs = ['All Segments', 'High Performing', 'Underperforming', 'Overlapping', 'Consumer Cohorts']

  const filteredSegments = mockAudienceSegments.filter(seg => {
    if (activeTab === 'All Segments') return true
    if (activeTab === 'High Performing') return seg.verdict === 'Scale' || (seg.roas && seg.roas >= 3.0)
    if (activeTab === 'Underperforming') return seg.verdict === 'Review' || seg.verdict === 'Pause' || (seg.roas && seg.roas < 2.5)
    if (activeTab === 'Overlapping') return seg.overlapRisk === 'HIGH' || seg.overlapRisk === 'Medium'
    if (activeTab === 'Consumer Cohorts') return false
    return true
  })

  const toggleRow = (id: string) => {
    const newSet = new Set(expandedRows)
    if (newSet.has(id)) newSet.delete(id)
    else newSet.add(id)
    setExpandedRows(newSet)
  }

  const getOverlapRisk = (risk: string | null) => {
    if (!risk) return <span className="text-[#9AA0A6]">—</span>
    if (risk === 'Low') return <div className="flex items-center gap-[6px]"><span className="w-[6px] h-[6px] rounded-full bg-[#25C16F]" /><span className="text-[#25C16F] text-[11px] font-[500]">Low</span></div>
    if (risk === 'Medium') return <div className="flex items-center gap-[6px]"><span className="w-[6px] h-[6px] rounded-full bg-[#F08C00]" /><span className="text-[#F08C00] text-[11px] font-[500]">Medium</span></div>
    if (risk === 'HIGH') return <div className="flex items-center gap-[6px]"><span className="w-[6px] h-[6px] rounded-full bg-[#E2453C]" /><span className="text-[#E2453C] text-[11px] font-[700]">HIGH</span></div>
    return <span className="text-[#9AA0A6]">—</span>
  }

  const getPlatformIcon = (platform: string) => {
    switch(platform) {
      case 'Meta': return <Layers size={14} className="text-[#1877F2]" />
      case 'Google': return <Globe size={14} className="text-[#DB4437]" />
      case 'Shopify': return <ShoppingCart size={14} className="text-[#95BF47]" />
      case 'Klaviyo': return <Mail size={14} className="text-[#000000]" />
      default: return null
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[var(--fw-bg-page)] relative pb-[120px]">
      <div className="max-w-[1200px] mx-auto p-[24px_32px]">
        
        {/* Header */}
        <div className="mb-[24px]">
          <div className="flex items-center gap-[8px] mb-[4px]">
            <Users size={18} className="text-[#25C16F]" />
            <h1 className="text-[20px] font-[600] text-[var(--fw-text-primary)] leading-tight tracking-tight">
              Audience Intelligence
            </h1>
          </div>
          <p className="text-[13px] text-[#52575C]">
            Unified view of all audience segments across Meta Ads, Google Ads, and Shopify.
          </p>
        </div>

        {/* Top Bar */}
        <div className="flex items-center justify-between mb-[24px] pb-[16px] border-b border-[var(--fw-border)]">
          <div className="flex bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[2px]">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-[16px] py-[6px] text-[12px] font-[500] rounded-[6px] transition-all outline-none',
                  activeTab === tab
                    ? 'bg-[#E8F5EE] text-[#25C16F] shadow-sm'
                    : 'text-[var(--fw-text-secondary)] hover:text-[var(--fw-text-primary)] hover:bg-[var(--fw-bg-hover)]'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-[12px]">
            <button className="flex items-center gap-[6px] border border-[var(--fw-border)] active:scale-95 bg-[var(--fw-bg-surface)] hover:bg-[var(--fw-bg-hover)] px-[14px] py-[8px] rounded-[6px] text-[13px] font-[500] transition-all outline-none shadow-sm text-[var(--fw-text-secondary)]">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-3 gap-[20px] mb-[32px]">
          {/* Tile 1 */}
          <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)]">
            <div className="flex items-center justify-between mb-[12px]">
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Total Segments</span>
            </div>
            <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">{totalSegments}</div>
            <div className="flex items-center gap-[6px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[#9AA0A6]" />
              <p className="text-[12px] font-[500] text-[#9AA0A6]">Across 3 platforms</p>
            </div>
          </div>
          {/* Tile 2 */}
          <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)]">
            <div className="flex items-center justify-between mb-[12px]">
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Healthy Segments</span>
            </div>
            <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">{healthySegments}</div>
            <div className="flex items-center gap-[6px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[#25C16F]" />
              <p className="text-[12px] font-[500] text-[#25C16F]">ROAS &gt; 3.0x</p>
            </div>
          </div>
          {/* Tile 3 */}
          <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] relative group">
            <div className="flex items-center justify-between mb-[12px]">
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Overlap Detected</span>
              <TooltipProvider delayDuration={100}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info size={14} className="text-[#9AA0A6] cursor-help outline-none" />
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#1A1C1E] text-white border-none text-[12px] p-[8px_12px] max-w-[250px] leading-[1.5]">
                    Overlap means the same person is being targeted by two different audiences, causing you to compete against yourself and inflate your cost per purchase.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">{overlapSegments}</div>
            <div className="flex items-center gap-[6px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[#E2453C]" />
              <p className="text-[12px] font-[500] text-[#E2453C]">Wasting ~$210/day</p>
            </div>
          </div>
        </div>

        {/* Segment Table */}
        <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] shadow-[var(--fw-shadow-sm)] rounded-[8px] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F5F7FA] border-b border-[var(--fw-border)]">
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[20px] py-[12px] w-[35%]">SEGMENT NAME</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[10%]">PLATFORM</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[8%]">SIZE</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[10%]">AD SPEND/DAY</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[8%]">ROAS</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[8%]">CPA</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[15%]">OVERLAP RISK</th>
                <th className="font-[600] text-[#9AA0A6] text-[11px] uppercase tracking-wide px-[12px] py-[12px] w-[6%]"></th>
              </tr>
            </thead>
            <tbody>
              {filteredSegments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-[48px] text-[13px] text-[#9AA0A6] font-[500]">
                    No segments found matching this filter.
                  </td>
                </tr>
              ) : filteredSegments.map((seg, idx) => {
                const isExpanded = expandedRows.has(seg.id)
                const isLast = idx === filteredSegments.length - 1
                return (
                  <React.Fragment key={seg.id}>
                    <tr 
                      onClick={() => toggleRow(seg.id)}
                      className={cn(
                        "cursor-pointer transition-colors group",
                        isExpanded ? "bg-[#F8F9FB]" : "hover:bg-gray-50",
                        !isLast && !isExpanded ? "border-b border-[var(--fw-border)]" : ""
                      )}
                    >
                      <td className="px-[20px] py-[14px] align-middle">
                        <div className="flex flex-col">
                          <span className="text-[13px] font-[500] text-[#1A1C1E]">{seg.segmentName}</span>
                        </div>
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        <div className="flex items-center gap-[6px] text-[13px] text-[#52575C] font-[500]">
                          {getPlatformIcon(seg.platform)}
                          {seg.platform}
                        </div>
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        <span className="text-[13px] text-[#52575C] font-[400]">{seg.size.toLocaleString()}</span>
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        <span className="text-[13px] text-[#1A1C1E] font-[500]">
                          {seg.adSpendPerDay > 0 ? `$${seg.adSpendPerDay}` : <span className="text-[#9AA0A6] font-[400] text-[12px] bg-[#F0F2F5] px-[6px] py-[2px] rounded-[4px] ml-[2px]">PAUSED</span>}
                        </span>
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        {seg.roas ? (
                          <span className={cn(
                            "text-[13px] font-[500]",
                            seg.roas >= 3.0 ? "text-[#25C16F]" : seg.roas < 2.0 ? "text-[#E2453C]" : "text-[#F08C00]"
                          )}>
                            {seg.roas.toFixed(1)}x
                          </span>
                        ) : (
                          <span className="text-[#9AA0A6]">—</span>
                        )}
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        <span className="text-[13px] text-[#52575C] font-[400]">{seg.cpa ? `$${seg.cpa}` : '—'}</span>
                      </td>
                      <td className="px-[12px] py-[14px] align-middle">
                        {getOverlapRisk(seg.overlapRisk)}
                      </td>
                      <td className="px-[12px] py-[14px] align-middle relative pr-[16px]">
                        <div className="flex items-center justify-end">
                          <ChevronDown size={14} className={cn("text-[#9AA0A6] transition-transform duration-200", isExpanded && "rotate-180")} />
                        </div>
                      </td>
                    </tr>

                    {/* Expanded Row Content */}
                    {isExpanded && (
                      <tr className={cn(!isLast ? "border-b border-[var(--fw-border)]" : "")}>
                        <td colSpan={8} className="p-0 bg-[#F8F9FB] shadow-[inset_0_4px_6px_rgba(0,0,0,0.02)]">
                          <div className="p-[20px_24px]">
                            <p className="text-[10px] font-[700] uppercase text-[#9AA0A6] mb-[6px] tracking-[0.08em]">JOCKET ANALYSIS</p>
                            <p className="text-[13px] text-[#1A1C1E] font-[400] leading-[1.6] mb-[16px] max-w-[800px]">{seg.analysisSummary}</p>
                            
                            {(seg.overlapRisk === 'Medium' || seg.overlapRisk === 'HIGH') && seg.overlapDetail && (
                              <>
                                <p className="text-[10px] font-[700] uppercase text-[#E2453C] mb-[6px] tracking-[0.08em]">OVERLAP DETAIL</p>
                                <p className="text-[13px] text-[#1A1C1E] font-[400] leading-[1.6] mb-[16px] max-w-[800px]">{seg.overlapDetail}</p>
                              </>
                            )}

                            <p className="text-[10px] font-[700] uppercase text-[#25C16F] mb-[6px] tracking-[0.08em]">RECOMMENDED ACTION</p>
                            <p className="text-[13px] text-[#1A1C1E] font-[400] leading-[1.6] mb-[20px] max-w-[800px]">{seg.recommendedAction}</p>

                            <div className="flex items-center gap-[12px]">
                                <button className="bg-[#1A1C1E] text-white hover:bg-[#2D3135] px-[16px] py-[7px] rounded-[6px] text-[12px] font-[600] transition-colors outline-none flex items-center gap-[6px] shadow-sm active:scale-95">
                                  View in {seg.platform} Ads <ExternalLink size={14} />
                                </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Consumer Cohorts Tab View */}
        {activeTab === 'Consumer Cohorts' && (
          <div className="space-y-[16px]">
            <div className="bg-[var(--fw-amber-bg)] border border-[#FFD08A] rounded-[8px] p-[12px_16px] mb-[8px] flex items-center gap-[12px]">
              <Info size={18} className="text-[#F08C00] flex-shrink-0" />
              <span className="text-[13px] font-[500] text-[#935600] leading-tight">
                <strong className="font-[600]">Psychological Mapping Only.</strong> These cohorts represent consumer intelligence mindsets derived from organic signals. Not directly pushable as media audiences without intersection.
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
              {LOCAL_COHORTS.map((cohort, idx) => (
                <div key={idx} className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[20px] shadow-[var(--fw-shadow-sm)] flex flex-col h-full">
                  <h3 className="text-[15px] font-[600] text-[#1A1C1E] mb-[12px] pb-[12px] border-b border-[#F0F2F5] leading-snug">
                    {cohort.name}
                  </h3>
                  
                  <div className="space-y-[12px] flex-1">
                    <div>
                      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[2px] tracking-[0.05em]">Primary Job to be Done</span>
                      <span className="text-[13px] text-[#1A1C1E] font-[500]">{cohort.primaryJob}</span>
                    </div>
                    
                    <div>
                      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[4px] tracking-[0.05em]">Top Triggers</span>
                      <div className="flex flex-wrap gap-[6px]">
                        {cohort.triggers.map(t => (
                          <span key={t} className="bg-[#E8F5EE] text-[#25C16F] border border-[#A6E3C0] px-[8px] py-[2px] rounded text-[11px] font-[600]">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[2px] tracking-[0.05em]">Trust Barrier</span>
                      <span className="text-[13px] text-[#E2453C] font-[500]">{cohort.trustBarrier}</span>
                    </div>

                    <div>
                      <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[2px] tracking-[0.05em]">Best Message Angle</span>
                      <span className="text-[13px] text-[#1A1C1E] font-[500]">{cohort.bestMessage}</span>
                    </div>
                  </div>
                  
                  <div className="mt-[16px] pt-[12px] border-t border-[#F0F2F5]">
                    <span className="text-[11px] font-[600] text-[#9AA0A6] uppercase block mb-[6px] tracking-[0.05em]">Most Relevant Channels</span>
                    <div className="flex flex-wrap gap-[6px]">
                      {cohort.channels.map(c => (
                        <span key={c} className="bg-[#F5F7FA] text-[#52575C] border border-[#E5E7EB] px-[8px] py-[2px] rounded text-[11px] font-[600]">{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
