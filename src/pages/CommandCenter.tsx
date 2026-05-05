import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Filter, ArrowUpDown, ChevronDown, ChevronRight, LayoutGrid, List, AlertTriangle, Info, ArrowRight, Zap } from 'lucide-react'
import { MetricCard } from '@/components/metrics/MetricCard'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { mockCampaigns, mockDashboardMetrics, mockAggregateMetrics } from '@/data/mockCampaigns'
import { cn, formatCurrency, formatROAS } from '@/lib/utils'
import { useActionContext } from '@/context/ActionContext'
import { ActionModal } from '@/components/insights/ActionModal'
import { getInsightsByRole } from '@/data/mockInsights'

type SortKey = 'name' | 'spend' | 'ctr' | 'cpa' | 'roas' | 'revenue'
type SortDir = 'asc' | 'desc'

function StatusBadge({ status }: { status: string }) {
  if (status === 'URGENT') return (
    <span className="text-[10px] font-[700] uppercase rounded-full px-[8px] py-[3px] bg-[var(--fw-red-bg)] text-[var(--fw-red)] border border-[#F5A8A4]">
      Urgent
    </span>
  )
  if (status === 'REVIEW') return (
    <span className="text-[10px] font-[700] uppercase rounded-full px-[8px] py-[3px] bg-[var(--fw-amber-bg)] text-[var(--fw-amber)] border border-[#FFD08A]">
      Review
    </span>
  )
  if (status === 'ON TRACK' || status === 'ACTIVE') return (
    <span className="text-[10px] font-[700] uppercase rounded-full px-[8px] py-[3px] bg-[var(--fw-green-bg)] text-[var(--fw-green)] border border-[var(--fw-green-border)]">
      On Track
    </span>
  )
  return (
    <span className="text-[10px] font-[700] uppercase rounded-full px-[8px] py-[3px] bg-[var(--fw-purple-bg)] text-[var(--fw-purple)] border border-[#C4B5FD]">
      Opportunity
    </span>
  )
}

export function CommandCenter() {
  const [sortKey, setSortKey] = useState<SortKey>('spend')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [expandedCampaign, setExpandedCampaign] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()
  const { logAction, resolvedCards } = useActionContext()
  const [modalCampaignId, setModalCampaignId] = useState<string | null>(null)

  const handleScrollToTable = () => {
    document.getElementById('campaign-table-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const sortedCampaigns = [...mockCampaigns].sort((a, b) => {
    let aVal: number | string, bVal: number | string
    switch (sortKey) {
      case 'name': aVal = a.name; bVal = b.name; break
      case 'spend': aVal = a.metrics.spend; bVal = b.metrics.spend; break
      case 'ctr': aVal = a.metrics.ctr; bVal = b.metrics.ctr; break
      case 'cpa': aVal = a.metrics.cpa; bVal = b.metrics.cpa; break
      case 'roas': aVal = a.metrics.roas; bVal = b.metrics.roas; break
      case 'revenue': aVal = a.metrics.revenue; bVal = b.metrics.revenue; break
      default: aVal = a.metrics.spend; bVal = b.metrics.spend
    }
    if (typeof aVal === 'string') return sortDir === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal)
    return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number)
  })

  const agg = mockAggregateMetrics

  const getInsightForCampaign = (campaignId: string) => {
    const all = getInsightsByRole('performance_marketer')
    const mapped: Record<string, string> = {
      'camp-201': 'LO-20010',
      'camp-202': 'LO-20021',
      'camp-203': 'LO-20033',
      'camp-204': 'LO-20042',
      'camp-205': 'LO-20055',
      'camp-207': 'LO-20078',
      'camp-208': 'LO-20105',
      'camp-209': 'LO-20092',
      'camp-210': 'LO-20120',
    }
    return all.find(i => i.id === mapped[campaignId]) || null
  }

  const allActiveInsights = getInsightsByRole('performance_marketer').filter(i => !resolvedCards.includes(i.id))

  return (
    <div className="max-w-[1440px] pt-[24px]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[32px]">
        <div>
          <h1 className="text-[20px] font-[600] text-[var(--fw-text-primary)]">Command Center</h1>
          <p className="text-[13px] text-[var(--fw-text-secondary)] mt-[2px]">
            Meta Ads — Real-time performance across <span className="font-medium text-[var(--fw-text-primary)]">{mockCampaigns.length} campaigns</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
           {/* Placeholder for Filter actions matched to Freshworks outlined style */}
        </div>
      </div>

      {/* Freshworks Content Layout */}
      
      {/* Overall Stats Bar */}
      <div className="mb-[24px] bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[20px_24px]">
        <div className="flex flex-wrap items-center gap-[40px]">
          
          <div className="flex flex-col">
            <span className="text-[10px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-wide mb-1">ROAS TARGET</span>
            <div className="flex items-baseline gap-[8px]">
              <span className={cn(
                'text-[28px] font-[700] tracking-tight',
                agg.blendedROAS >= agg.targetROAS ? 'text-[var(--fw-green)]' : 'text-[var(--fw-red)]'
              )}>
                {formatROAS(agg.targetROAS)}
              </span>
              <span className="text-[14px] text-[var(--fw-text-secondary)] font-[500]">/ {formatROAS(agg.blendedROAS)} actual</span>
              {agg.blendedROAS >= agg.targetROAS && (
                <span className="ml-[8px] text-[11px] font-[500] text-[var(--fw-green)] flex items-center gap-[4px]">
                  ✓ Above Target
                </span>
              )}
            </div>
          </div>
          
          <div className="h-[48px] w-px bg-[var(--fw-border-strong)] hidden md:block" />
          
          <div className="flex items-center gap-[24px] flex-1">
            <div className="flex flex-col">
              <span className="text-[10px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-wide mb-1">BUDGET UTILIZATION</span>
              <div className="flex items-baseline gap-[8px]">
                <span className={cn(
                  'text-[28px] font-[700] tracking-tight',
                  agg.budgetUtilization >= 85 ? 'text-[var(--fw-green)]' : 'text-[var(--fw-blue)]'
                )}>
                  {formatCurrency(agg.totalSpend)}
                </span>
                <span className="text-[14px] text-[var(--fw-text-secondary)] font-[500]">
                  / {formatCurrency(Math.round(agg.totalSpend / (agg.budgetUtilization / 100)))}
                </span>
                <span className="ml-[8px] text-[11px] font-[500] text-[var(--fw-text-muted)] bg-[var(--fw-bg-page)] rounded-[6px] px-[8px] py-[2px] border border-[var(--fw-border)] shadow-sm">
                  {agg.budgetUtilization}% used
                </span>
              </div>
            </div>
          </div>
          
          <div className="h-[48px] w-px bg-[var(--fw-border-strong)] hidden lg:block" />
          
          <div className="flex flex-col ml-auto">
            <span className="text-[10px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-wide mb-[8px]">ACTIVE ANOMALIES</span>
            <div className="flex items-center gap-[8px]">
              <button onClick={handleScrollToTable} className="text-[12px] font-[600] text-[var(--fw-red)] flex items-center gap-[6px] bg-[var(--fw-red-bg)] hover:bg-[#FADCD9] transition-colors p-[4px_10px] rounded-full border border-[#F5A8A4]">
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--fw-red)] animate-pulse"></span>
                {allActiveInsights.filter(i => i.severity === 'RED').length} urgent
              </button>
              <button onClick={handleScrollToTable} className="text-[12px] font-[600] text-[var(--fw-amber)] flex items-center gap-[6px] bg-[var(--fw-amber-bg)] hover:bg-[#FDE2BB] transition-colors p-[4px_10px] rounded-full border border-[#FFD08A]">
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--fw-amber)]"></span>
                {allActiveInsights.filter(i => i.severity === 'AMBER').length} review
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Consumer Influence Layer */}
      <div className="mb-[24px]">
        <h3 className="text-[14px] font-[600] text-[#1A1C1E] mb-[12px] flex items-center gap-[6px]">
          <Zap size={16} className="text-[#7C3AED]" /> Consumer Influence Layer
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] mb-[16px]">
          <button 
            onClick={() => navigate('/consumer-intel?tab=Platform%20Signals')}
            className="w-full bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] flex items-center justify-between hover:border-[#CFD7DF] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)] cursor-pointer"
          >
            <span className="text-[13px] text-[var(--fw-text-secondary)] font-[500]">Platform Signals</span>
            <span className="text-[20px] font-[700] text-[var(--fw-red)]">4</span>
          </button>
          
          <button 
            onClick={() => navigate('/consumer-intel?tab=Opportunities')}
            className="w-full bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] flex items-center justify-between hover:border-[#CFD7DF] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)] cursor-pointer"
          >
            <span className="text-[13px] text-[var(--fw-text-secondary)] font-[500]">Opportunities</span>
            <span className="text-[20px] font-[700] text-[var(--fw-green)]">3</span>
          </button>
          
          <button 
            onClick={() => navigate('/consumer-intel?tab=Competitor%20Watch')}
            className="w-full bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] flex items-center justify-between hover:border-[#CFD7DF] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)] cursor-pointer"
          >
            <span className="text-[13px] text-[var(--fw-text-secondary)] font-[500]">Competitor Watch</span>
            <span className="text-[20px] font-[700] text-[var(--fw-amber)]">2</span>
          </button>
        </div>
        
        <div className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)]">
          <h4 className="text-[12px] font-[600] text-[var(--fw-text-primary)] mb-[12px] uppercase tracking-[0.05em]">Why performance may be changing</h4>
          <div className="space-y-[12px]">
            <div className="flex items-start gap-[8px]">
              <div className="mt-[5px] w-[5px] h-[5px] rounded-full bg-[var(--fw-red)] flex-shrink-0" />
              <p className="text-[13px] text-[var(--fw-text-secondary)] leading-snug"><strong className="text-[var(--fw-text-primary)] font-[600]">CTR drop</strong> linked to creative-message fatigue in Vitamin C</p>
            </div>
            <div className="flex items-start gap-[8px]">
              <div className="mt-[5px] w-[5px] h-[5px] rounded-full bg-[var(--fw-amber)] flex-shrink-0" />
              <p className="text-[13px] text-[var(--fw-text-secondary)] leading-snug"><strong className="text-[var(--fw-text-primary)] font-[600]">CVR drop</strong> linked to texture complaints in landing page reviews</p>
            </div>
            <div className="flex items-start gap-[8px]">
              <div className="mt-[5px] w-[5px] h-[5px] rounded-full bg-[var(--fw-purple)] flex-shrink-0" />
              <p className="text-[13px] text-[var(--fw-text-secondary)] leading-snug"><strong className="text-[var(--fw-text-primary)] font-[600]">Search interest shifting</strong> toward tinted sunscreen expectations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] mb-[32px]">
        {mockDashboardMetrics.map((metric, i) => (
           <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>

      {/* Campaign Table container */}
      <div id="campaign-table-section" className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] overflow-hidden">
        
        {/* Header */}
        <div className="px-[20px] py-[16px] border-b border-[var(--fw-border)] flex items-center justify-between">
          <h2 className="text-[15px] font-[600] text-[var(--fw-text-primary)]">Campaign Performance</h2>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Table Column Headers */}
            <div className="grid grid-cols-[2.5fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-[16px] px-[20px] py-[10px] border-b border-[var(--fw-border)] bg-[var(--fw-bg-page)] text-[11px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-[0.07em]">
              {[
                { key: 'name' as SortKey, label: 'Campaign' },
                { key: 'spend' as SortKey, label: 'Ad Spend' },
                { key: 'ctr' as SortKey, label: 'Click Rate' },
                { key: 'cpa' as SortKey, label: 'CPA' },
                { key: 'roas' as SortKey, label: 'ROAS' },
                { key: 'revenue' as SortKey, label: 'Total Sales' },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center gap-[6px] min-w-0">
                  <button
                    onClick={() => toggleSort(key)}
                    className="flex items-center gap-[4px] hover:text-[var(--fw-text-primary)] transition-colors text-left group truncate outline-none focus-visible:ring-2 focus-visible:ring-[var(--fw-green)]"
                  >
                    <span className="truncate">{label}</span>
                    <ArrowUpDown size={12} className={cn("transition-colors flex-shrink-0", sortKey === key ? 'text-[var(--fw-green)]' : 'text-[var(--fw-text-muted)] group-hover:text-[var(--fw-text-secondary)]')} />
                  </button>
                </div>
              ))}
              <span>Status</span>
            </div>

            {/* Table Rows */}
            <div className="bg-[var(--fw-bg-surface)]">
              {sortedCampaigns.map((campaign, idx) => (
                <div key={campaign.id} className="group border-b border-[#F0F2F5] last:border-0 hover:bg-[var(--fw-bg-hover)] transition-colors">
                  <div
                    className={cn(
                      "grid grid-cols-[2.5fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-[16px] px-[20px] py-[14px] cursor-pointer items-center"
                    )}
                    onClick={() => setExpandedCampaign(expandedCampaign === campaign.id ? null : campaign.id)}
                  >
                    <div className="flex items-center gap-[8px] min-w-0">
                      <div className="flex-shrink-0 text-[var(--fw-text-muted)]">
                        {expandedCampaign === campaign.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </div>
                      <span className="text-[13px] font-[500] text-[var(--fw-text-primary)] truncate">{campaign.name}</span>
                    </div>
                    
                    <span className="text-[13px] font-mono text-[var(--fw-text-primary)] font-variant-numeric tabular-nums">{formatCurrency(campaign.metrics.spend)}</span>
                    <span className="text-[13px] font-mono text-[var(--fw-text-primary)] font-variant-numeric tabular-nums">{campaign.metrics.ctr.toFixed(2)}%</span>
                    <span className="text-[13px] font-mono text-[var(--fw-text-primary)] font-variant-numeric tabular-nums">{formatCurrency(campaign.metrics.cpa)}</span>
                    
                    <span className={cn(
                      'text-[13px] font-[600] font-mono font-variant-numeric tabular-nums',
                      campaign.metrics.roas > 3.5 ? 'text-[var(--fw-green)]' 
                        : campaign.metrics.roas >= 2.0 ? 'text-[var(--fw-amber)]' 
                        : 'text-[var(--fw-red)]'
                    )}>
                      {formatROAS(campaign.metrics.roas)}
                    </span>
                    
                    <span className="text-[13px] font-mono text-[var(--fw-text-primary)] font-variant-numeric tabular-nums">{formatCurrency(campaign.metrics.revenue)}</span>
                    
                    <div className="flex items-center">
                       <StatusBadge status={campaign.anomalySeverity === 'RED' ? 'URGENT' : campaign.anomalySeverity === 'AMBER' ? 'REVIEW' : 'ON TRACK'} />
                    </div>
                  </div>

                  {/* Expanded: Ad Sets */}
                  {expandedCampaign === campaign.id && (
                    <div className="bg-[var(--fw-bg-page)] pb-[16px] border-y border-[var(--fw-border)] shadow-inner w-full">
                      {campaign.anomalyMessage && (
                        <div className="m-[16px_20px] p-[12px_16px] rounded-[6px] border bg-[var(--fw-bg-surface)] border-[var(--fw-border)] flex items-center justify-between gap-[16px]">
                          <div className="flex flex-col">
                            <span className={cn("text-[10px] font-[700] uppercase tracking-wide mb-[4px]", campaign.anomalySeverity === 'RED' ? 'text-[var(--fw-red)]' : campaign.anomalySeverity === 'GREEN' ? 'text-[var(--fw-green)]' : 'text-[var(--fw-amber)]')}>Detected Anomaly</span>
                            <div className="flex items-center gap-[8px] text-[13px] text-[var(--fw-text-primary)] font-[500]">
                              <AlertTriangle size={14} className={cn(campaign.anomalySeverity === 'RED' ? 'text-[var(--fw-red)]' : campaign.anomalySeverity === 'GREEN' ? 'text-[var(--fw-green)]' : 'text-[var(--fw-amber)]')} />
                              <span>{campaign.anomalyMessage}</span>
                            </div>
                          </div>
                          
                          {/* Dew Style Button */}
                          <button 
                            className={cn(
                              "text-white text-[12px] font-[600] rounded-[6px] px-[14px] py-[6px] transition-all outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
                              campaign.anomalySeverity === 'RED' 
                                ? 'bg-[var(--fw-red)] hover:brightness-95 focus-visible:ring-[var(--fw-red)]' 
                                : campaign.anomalySeverity === 'GREEN' 
                                ? 'bg-[var(--fw-green)] hover:brightness-95 focus-visible:ring-[var(--fw-green)]' 
                                : 'bg-[var(--fw-amber)] hover:brightness-95 focus-visible:ring-[var(--fw-amber)]'
                            )}
                            onClick={() => setModalCampaignId(campaign.id)}
                          >
                            Review & Act
                          </button>
                        </div>
                      )}
                      
                      <div className="mt-[8px] text-[10px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-wide px-[20px] py-[8px] border-b border-[var(--fw-border)] flex items-center gap-[8px]">
                        <span>└</span> Ad Sets
                      </div>
                      
                      {campaign.adSets.map((adSet) => (
                        <div key={adSet.id} className="grid grid-cols-[2.5fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-[16px] px-[20px] py-[10px] text-[13px] hover:bg-[var(--fw-bg-hover)] transition-colors border-b border-[var(--fw-border)] last:border-0 bg-[var(--fw-bg-surface)] items-center">
                          <div className="flex items-center gap-[8px] pl-[24px] min-w-0">
                            <div className="w-[4px] h-[4px] rounded-full bg-[var(--fw-text-muted)] flex-shrink-0" />
                            <span className="font-[500] text-[var(--fw-text-secondary)] truncate">{adSet.name}</span>
                          </div>
                          <span className="text-[var(--fw-text-primary)] font-mono tabular-nums">{formatCurrency(adSet.metrics.spend)}</span>
                          <span className="text-[var(--fw-text-primary)] font-mono tabular-nums">{adSet.metrics.ctr.toFixed(2)}%</span>
                          <span className="text-[var(--fw-text-primary)] font-mono tabular-nums">{formatCurrency(adSet.metrics.cpa)}</span>
                          <span className="font-[600] text-[var(--fw-text-secondary)] font-mono tabular-nums">{formatROAS(adSet.metrics.roas)}</span>
                          <span className="text-[var(--fw-text-primary)] font-mono tabular-nums">{formatCurrency(adSet.metrics.revenue)}</span>
                          <div>
                            <span className="text-[10px] font-[600] text-[var(--fw-text-secondary)] uppercase px-[6px] py-[2px] rounded-[4px] border border-[var(--fw-border)] bg-[var(--fw-bg-page)] inline-block w-fit">
                              {adSet.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {modalCampaignId && (
        <ActionModal
          insight={getInsightForCampaign(modalCampaignId)!}
          isOpen={!!modalCampaignId}
          onClose={() => setModalCampaignId(null)}
          onConfirm={() => {
            const insight = getInsightForCampaign(modalCampaignId)!;
            logAction(insight.id, insight.recommendation.actionLabel, insight.headline)
            setModalCampaignId(null)
          }}
        />
      )}
    </div>
  )
}
