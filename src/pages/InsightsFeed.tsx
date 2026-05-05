import React, { useState, useMemo, useEffect } from 'react'
import { Filter, SortDesc, Zap } from 'lucide-react'
import { InsightCard } from '@/components/insights/InsightCard'
import { getInsightsByRole } from '@/data/mockInsights'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { id: 'all', label: 'All Insights' },
  { id: 'creative', label: 'Creative & Copy' },
  { id: 'budget', label: 'Budget & Pacing' },
  { id: 'audience', label: 'Audience & Targeting' },
  { id: 'performance', label: 'Performance (CPA/ROAS)' },
  { id: 'consumer_signals', label: 'Consumer Signals' },
]

export function mapCategoryToTab(cat: string): string {
  if (cat.includes('creative') || cat.includes('compliance') || cat.includes('policy')) return 'creative'
  if (cat.includes('budget') || cat.includes('competitor') || cat.includes('seasonal')) return 'budget'
  if (cat.includes('audience') || cat.includes('overlap') || cat.includes('roas')) return 'audience'
  return 'performance'
}

export function InsightsFeed() {
  const allInsights = getInsightsByRole('performance_marketer')
  const [activeTab, setActiveTab] = useState('all')
  const [actionedIds, setActionedIds] = useState<Set<string>>(new Set())
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)
  const [selectedSeverities, setSelectedSeverities] = useState<Set<string>>(new Set(['RED', 'AMBER', 'BLUE/GREEN']))
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set(['Meta', 'Google', 'TikTok', 'Shopify']))

  const [activeSort, setActiveSort] = useState<'severity' | 'impact' | 'recent'>('severity')
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element
      if (!target.closest('.filter-container')) {
        setShowFilterDropdown(false)
      }
      if (!target.closest('.sort-container')) {
        setShowSortDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredInsights = useMemo(() => {
    if (activeTab === 'consumer_signals') return [] // Handled separately
    return allInsights.filter((insight) => {
      if (activeTab !== 'all' && mapCategoryToTab(insight.category) !== activeTab) return false
      
      const isGrowth = insight.severity === 'BLUE' || insight.severity === 'GREEN'
      const checkSeverity = isGrowth ? 'BLUE/GREEN' : insight.severity

      if (!selectedSeverities.has(checkSeverity)) return false
      
      if (insight.platform && !selectedPlatforms.has(insight.platform)) return false
      
      return true
    })
  }, [allInsights, activeTab, selectedSeverities, selectedPlatforms])

  const handleAction = (id: string) => {
    setActionedIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }

  const sortedInsights = useMemo(() => {
    return [...filteredInsights].sort((a, b) => {
      if (activeSort === 'severity') {
        const score: Record<string, number> = { 'RED': 3, 'AMBER': 2, 'BLUE': 1, 'GREEN': 1 }
        const scoreDiff = (score[b.severity] || 0) - (score[a.severity] || 0)
        if (scoreDiff !== 0) return scoreDiff
        // fallback to dollarImpact
        return (b.dollarImpact || 0) - (a.dollarImpact || 0)
      }
      if (activeSort === 'impact') {
        return (b.dollarImpact || 0) - (a.dollarImpact || 0)
      }
      if (activeSort === 'recent') {
        return b.timestamp.getTime() - a.timestamp.getTime()
      }
      return 0
    })
  }, [filteredInsights, activeSort])

  const leftColumnInsights: any[] = []
  const rightColumnInsights: any[] = []
  
  sortedInsights.forEach((insight, idx) => {
    if (idx % 2 === 0) leftColumnInsights.push(insight)
    else rightColumnInsights.push(insight)
  })

  const interleavedInsights: any[] = []
  const maxLen = Math.max(leftColumnInsights.length, rightColumnInsights.length)
  for (let i = 0; i < maxLen; i++) {
    if (i < leftColumnInsights.length) interleavedInsights.push(leftColumnInsights[i])
    if (i < rightColumnInsights.length) interleavedInsights.push(rightColumnInsights[i])
  }

  return (
    <div className="max-w-[1440px] pt-[24px]">
      {/* ── Header ── */}
      <div className="mb-[24px] flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
        <div>
          <h1 className="text-[20px] font-[600] text-[var(--fw-text-primary)] mb-[2px] flex items-center gap-[8px]">
            <Zap className="text-[var(--fw-green)]" size={18} />
            Insights Feed
          </h1>
          <p className="text-[13px] text-[var(--fw-text-secondary)] font-[500]">
            Active anomalies and cross-platform opportunities detected by Jocket.
          </p>
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px] mb-[32px] border-b border-[var(--fw-border)]">
        <div className="flex items-center overflow-x-auto w-full sm:w-auto no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id
            
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  'px-[16px] py-[10px] text-[13px] transition-colors whitespace-nowrap outline-none flex items-center gap-[6px]',
                  isActive 
                    ? 'font-[600] text-[#1A1C1E] border-b-[2px] border-[#25C16F]' 
                    : 'text-[#9AA0A6] hover:text-[#52575C] font-[500] border-b-[2px] border-transparent'
                )}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
        
        <div className="flex items-center gap-[8px] flex-shrink-0 pb-[8px]">
          <div className="relative filter-container">
            <button 
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className={cn(
                "flex items-center gap-[6px] border bg-[var(--fw-bg-surface)] text-[13px] font-[500] rounded-[6px] p-[7px_14px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]",
                showFilterDropdown || selectedSeverities.size < 3
                  ? "border-[var(--fw-green)] text-[var(--fw-green)] bg-[#E8F5EE]" 
                  : "border-[var(--fw-border)] text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)]"
              )}
            >
              <Filter size={14} /> Filter
              {selectedSeverities.size < 3 && <span className="ml-[2px] bg-[var(--fw-green)] text-white text-[10px] px-[5px] py-[2px] rounded-full leading-none font-[700]">{selectedSeverities.size}</span>}
            </button>
            
            {showFilterDropdown && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[200px] bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] z-[100] py-[8px]">
                <div className="px-[12px] pb-[8px] mb-[4px] border-b border-[#E5E7EB] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                  Filter by Urgency
                </div>
                {[
                  { id: 'RED', label: 'Critical', color: '#E2453C' },
                  { id: 'AMBER', label: 'Review', color: '#F08C00' },
                  { id: 'BLUE/GREEN', label: 'Growth', color: '#7C3AED' },
                ].map(sev => (
                  <label key={sev.id} className="flex items-center px-[12px] py-[8px] hover:bg-[#F5F7FA] cursor-pointer text-[13px] font-[500] text-[#1A1C1E] transition-colors group">
                    <input 
                      type="checkbox" 
                      checked={selectedSeverities.has(sev.id)}
                      onChange={() => {
                        const next = new Set(selectedSeverities)
                        if (next.has(sev.id)) next.delete(sev.id)
                        else next.add(sev.id)
                        if (next.size === 0) return // Ensure at least 1 is selected
                        setSelectedSeverities(next)
                      }}
                      className="mr-[12px] w-[14px] h-[14px] rounded-[4px] border border-[#DDE1E9] text-[#25C16F] focus:ring-[#25C16F] focus:ring-offset-0 cursor-pointer accent-[#25C16F]"
                    />
                    <span className="w-[8px] h-[8px] rounded-full mr-[8px]" style={{ backgroundColor: sev.color }} />
                    {sev.label}
                  </label>
                ))}
                
                <div className="px-[12px] pb-[8px] mt-[8px] mb-[4px] border-b border-[#E5E7EB] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                  Filter by Platform
                </div>
                {['Meta', 'Google', 'TikTok', 'Shopify'].map(platform => (
                  <label key={platform} className="flex items-center px-[12px] py-[8px] hover:bg-[#F5F7FA] cursor-pointer text-[13px] font-[500] text-[#1A1C1E] transition-colors group">
                    <input 
                      type="checkbox" 
                      checked={selectedPlatforms.has(platform)}
                      onChange={() => {
                        const next = new Set(selectedPlatforms)
                        if (next.has(platform)) next.delete(platform)
                        else next.add(platform)
                        if (next.size === 0) return // Ensure at least 1 is selected
                        setSelectedPlatforms(next)
                      }}
                      className="mr-[12px] w-[14px] h-[14px] rounded-[4px] border border-[#DDE1E9] text-[#25C16F] focus:ring-[#25C16F] focus:ring-offset-0 cursor-pointer accent-[#25C16F]"
                    />
                    {platform}
                  </label>
                ))}
              </div>
            )}
          </div>
          <div className="relative sort-container">
            <button 
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className={cn(
                "flex items-center gap-[6px] border bg-[var(--fw-bg-surface)] text-[13px] font-[500] rounded-[6px] p-[7px_14px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]",
                showSortDropdown ? "border-[var(--fw-green)] text-[var(--fw-green)] bg-[#E8F5EE]" : "border-[var(--fw-border)] text-[var(--fw-text-secondary)] hover:bg-[var(--fw-bg-hover)]"
              )}
            >
              <SortDesc size={14} /> 
              Sort: {activeSort === 'severity' ? 'Severity' : activeSort === 'impact' ? 'Highest Impact' : 'Recent'}
            </button>
            {showSortDropdown && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[160px] bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] z-[100] py-[8px]">
                <div className="px-[12px] pb-[8px] mb-[4px] border-b border-[#E5E7EB] text-[11px] font-[600] text-[#9AA0A6] uppercase tracking-[0.05em]">
                  Sort By
                </div>
                {[
                  { id: 'severity', label: 'Severity' },
                  { id: 'impact', label: 'Highest Impact' },
                  { id: 'recent', label: 'Most Recent' }
                ].map(opt => (
                  <button 
                    key={opt.id} 
                    onClick={() => {
                      setActiveSort(opt.id as 'severity' | 'impact' | 'recent')
                      setShowSortDropdown(false)
                    }}
                    className={cn(
                      "w-full text-left px-[12px] py-[8px] hover:bg-[#F5F7FA] cursor-pointer text-[13px] transition-colors",
                      activeSort === opt.id ? "font-[600] text-[#1A1C1E] bg-[#F5F7FA]" : "font-[500] text-[#52575C]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Grid Layout ── */}
      {activeTab === 'consumer_signals' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
          {[
            { cat: 'RISING COMPLAINT THEME', msg: 'Vitamin C serum reviews show rising concern around stickiness in humid climates.', sev: 'CRITICAL', color: '#E2453C', bg: '#FDECEA' },
            { cat: 'PLATFORM NARRATIVE MISMATCH', msg: 'YouTube creators praise glow outcomes, while website reviews ask for less tackiness.', sev: 'REVIEW', color: '#F08C00', bg: '#FFF3E0' },
            { cat: 'COMPETITOR CLAIM SHIFT', msg: 'Minimalist is gaining traction around barrier repair and credibility.', sev: 'CRITICAL', color: '#E2453C', bg: '#FDECEA' },
            { cat: 'UNMET JOB ALERT', msg: 'Search volume around tinted sunscreen for Indian skin tones is rising.', sev: 'GROWTH', color: '#7C3AED', bg: '#F5F3FF' },
            { cat: 'MESSAGE OPPORTUNITY', msg: "Millennial mothers prefer 'safe for everyday use' over 'natural' language.", sev: 'GROWTH', color: '#7C3AED', bg: '#F5F3FF' },
            { cat: 'SEARCH TREND CHANGE', msg: 'Rising intent phrases matching chemical-free replacements entering summer.', sev: 'GROWTH', color: '#7C3AED', bg: '#F5F3FF' },
          ].map((feed, idx) => (
            <div key={idx} className="bg-white border text-left border-[#E5E7EB] rounded-[8px] p-[20px] shadow-sm flex flex-col gap-[16px]" style={{ borderLeft: `3px solid ${feed.color}` }}>
              <div className="flex items-center gap-[8px]">
                <div className="text-[10px] font-[700] uppercase rounded-[4px] px-[8px] py-[3px] leading-none" style={{ backgroundColor: feed.bg, color: feed.color, borderColor: feed.color, borderWidth: 1 }}>
                  {feed.sev}
                </div>
                <span className="text-[#DDE1E9] text-[10px]">·</span>
                <span className="text-[10px] font-semibold text-[#9AA0A6] uppercase tracking-[0.07em]">{feed.cat}</span>
              </div>
              <h4 className="text-[15px] font-[500] text-[#1A1C1E] flex-1 leading-snug">{feed.msg}</h4>
              <div className="flex flex-wrap gap-[8px] mt-auto border-t border-[#F0F2F5] pt-[12px]">
                <button className="text-[12px] font-[600] text-[#25C16F] bg-[#E8F5EE] border border-[#A6E3C0] hover:bg-[#D1E8DB] px-[12px] py-[6px] rounded-[4px] transition-colors whitespace-nowrap">View in Consumer Intel</button>
                <button className="text-[12px] font-[600] text-[#52575C] bg-[#F5F7FA] border border-[#E5E7EB] hover:bg-[#E5E7EB] px-[12px] py-[6px] rounded-[4px] transition-colors whitespace-nowrap">Create Brief</button>
                <button className="text-[12px] font-[600] text-[#52575C] bg-[#F5F7FA] border border-[#E5E7EB] hover:bg-[#E5E7EB] px-[12px] py-[6px] rounded-[4px] transition-colors whitespace-nowrap">Compare Platforms</button>
              </div>
            </div>
          ))}
        </div>
      ) : filteredInsights.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px] items-start">
          {interleavedInsights.map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              isFeatured={false} 
              onAction={handleAction}
            />
          ))}
        </div>
      ) : (
        <div className="py-[64px] text-center rounded-[8px] border border-dashed border-[var(--fw-border)] bg-[var(--fw-bg-hover)]">
          <div className="w-[48px] h-[48px] rounded-full bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] flex items-center justify-center mx-auto mb-[16px] shadow-[var(--fw-shadow-sm)]">
            <Zap className="text-[var(--fw-text-muted)]" size={20} />
          </div>
          <h3 className="text-[15px] font-[600] text-[var(--fw-text-primary)] mb-[4px]">No insights found</h3>
          <p className="text-[13px] text-[var(--fw-text-secondary)] max-w-sm mx-auto font-[500]">
            We couldn't find any active anomalies matching this category. Everything looks good here!
          </p>
        </div>
      )}
    </div>
  )
}
