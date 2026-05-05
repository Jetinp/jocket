import React, { useState } from 'react'
import { Info, TrendingUp, AlertTriangle, Sparkles } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useNavigate } from 'react-router-dom'
import { getInsightsByRole } from '@/data/mockInsights'
import { useActionContext } from '@/context/ActionContext'
import { useAIAssistant } from '@/context/AIAssistantContext'
import { cn } from '@/lib/utils'
import { Insight } from '@/types'

export function MorningBrief() {
  const { resolvedCards } = useActionContext()
  const { openWithMessage } = useAIAssistant()
  const insights = getInsightsByRole('performance_marketer')
  const navigate = useNavigate()

  const greeting = (() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  })()

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const pulseStats = [
    {
      label: 'Campaign Efficiency',
      tooltip: 'Composite score of ROAS, CTR, and budget utilization across all active campaigns. 100 = fully optimized.',
      score: 81,
      delta: '↑ +7 this week',
      deltaColor: '#25C16F',
      status: 'Good',
      color: '#25C16F',
      data: [
        { day: 1, value: 74 }, { day: 2, value: 76 }, { day: 3, value: 75 },
        { day: 4, value: 77 }, { day: 5, value: 78 }, { day: 6, value: 80 }, { day: 7, value: 81 },
      ]
    },
    {
      label: 'Creative Variety',
      tooltip: 'Diversity of ad creatives in rotation. Low scores indicate creative fatigue risk.',
      score: 45,
      delta: '↓ -23 this week',
      deltaColor: '#E2453C',
      status: 'Low',
      color: '#E2453C',
      data: [
        { day: 1, value: 68 }, { day: 2, value: 65 }, { day: 3, value: 60 },
        { day: 4, value: 57 }, { day: 5, value: 52 }, { day: 6, value: 48 }, { day: 7, value: 45 },
      ]
    },
    {
      label: 'Audience Reach',
      tooltip: 'Estimated % of your target audience currently being served ads.',
      score: 76,
      delta: '↓ -3 this week',
      deltaColor: '#F08C00',
      status: 'Fair',
      color: '#F08C00',
      data: [
        { day: 1, value: 79 }, { day: 2, value: 78 }, { day: 3, value: 77 },
        { day: 4, value: 76 }, { day: 5, value: 75 }, { day: 6, value: 76 }, { day: 7, value: 76 },
      ]
    },
    {
      label: 'Conversion Funnel',
      tooltip: 'Health of the click-to-purchase journey. Drops indicate landing page or checkout friction.',
      score: 88,
      delta: '↑ +3 this week',
      deltaColor: '#25C16F',
      status: 'Good',
      color: '#25C16F',
      data: [
        { day: 1, value: 85 }, { day: 2, value: 86 }, { day: 3, value: 87 },
        { day: 4, value: 86 }, { day: 5, value: 87 }, { day: 6, value: 88 }, { day: 7, value: 88 },
      ]
    },
  ]

  const activeInsights = insights.filter(i => !resolvedCards.includes(i.id))
  
  const urgentInsights = activeInsights.filter(i => i.severity === 'RED')
  const reviewInsights = activeInsights.filter(i => i.severity === 'AMBER')
  const opportunityInsights = activeInsights.filter(i => i.severity === 'BLUE' || i.severity === 'GREEN')

  const urgentValue = urgentInsights.reduce((acc, i) => acc + (i.dollarImpact || 0), 0)
  const reviewValue = reviewInsights.reduce((acc, i) => acc + (i.dollarImpact || 0), 0)
  const opportunityValue = opportunityInsights.reduce((acc, i) => acc + (i.dollarImpact || 0), 0)

  const unresolvedUrgentCount = urgentInsights.length

  return (
    <div className="max-w-6xl mx-auto pb-[64px] pt-[24px]">

      {/* ── Page Header ── */}
      <div className="mb-[32px] flex flex-col md:flex-row md:items-end justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
        <div>
          <span className="text-[11px] text-[var(--fw-text-muted)] uppercase tracking-[0.06em]">{today}</span>
          <h1 className="text-[22px] font-[600] text-[var(--fw-text-primary)] mt-[2px]">
            {greeting}, Jetin 👋
          </h1>
        </div>
      </div>

      {/* ── Marketing Pulse — Freshdesk Cards ── */}
      <div className="mb-[48px] animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both" style={{ animationDelay: '50ms' }}>
        <p className="uppercase text-[10px] text-[var(--fw-text-muted)] tracking-[0.08em] font-[600] mb-[12px]">
          Marketing Pulse
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[16px] items-stretch">
          {pulseStats.map((stat, i) => {
            return (
              <div
                key={i}
                onClick={() => openWithMessage(stat.label)}
                className="group bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] flex flex-col justify-between h-[140px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.05)] cursor-pointer hover:border-[#D1D5DB] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-150"
              >
                <div className="px-[20px] pt-[16px] flex-1 flex flex-col">
                  {/* Row 1 - Top */}
                  <div className="flex items-center justify-between gap-[4px] mb-[12px]">
                    <div className="flex items-center gap-[4px]">
                      <span className="text-[12px] font-[500] text-[#52575C]">{stat.label}</span>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info size={13} className="text-[#9AA0A6] cursor-help outline-none hover:text-[#52575C] transition-colors" onClick={e => e.stopPropagation()} />
                        </TooltipTrigger>
                        <TooltipContent side="top" style={{ backgroundColor: '#1A1C1E', color: '#FFFFFF', maxWidth: '220px', padding: '8px 12px', borderRadius: '6px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', zIndex: 9999, border: 'none', lineHeight: 1.5 }} className="text-[12px] animate-in fade-in duration-150">
                          <p>{stat.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center gap-[3px] text-[10px] font-[500] text-[#9AA0A6]">
                      <Sparkles size={10} />Ask AI
                    </span>
                  </div>

                  {/* Row 2 - Middle (dominant) */}
                  <div className="flex justify-between items-start mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[36px] font-[700] text-[#1A1C1E] leading-none tracking-tight">
                        {stat.score}
                      </span>
                      <span className="text-[11px] font-[500] mt-[4px]" style={{ color: stat.deltaColor }}>
                        {stat.delta}
                      </span>
                    </div>

                    <div className="flex items-center gap-[6px] mt-[4px]">
                      <span className="w-[6px] h-[6px] rounded-full" style={{ backgroundColor: stat.color }} />
                      <span className="text-[12px] font-[600]" style={{ color: stat.color }}>{stat.status}</span>
                    </div>
                  </div>
                </div>

                {/* Row 3 - Bottom Sparkline */}
                <div className="h-[36px] w-full mt-[8px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stat.data}>
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={stat.color}
                        fill={stat.color}
                        strokeWidth={1.5}
                        fillOpacity={0.08}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

              </div>
            )
          })}
        </div>
      </div>

      {/* ── Insights Summary ── */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both" style={{ animationDelay: '100ms' }}>
        <p className="uppercase text-[10px] text-[var(--fw-text-muted)] tracking-[0.08em] font-[600] mb-[12px]">
          Insights Summary
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {/* Urgent Card */}
          <div 
            onClick={() => navigate('/insights')}
            className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] hover:shadow-[var(--fw-shadow-md)] transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-[6px] mb-[12px]">
              <div className="bg-[var(--fw-red-bg)] text-[var(--fw-red)] rounded-[4px] p-[4px]">
                <AlertTriangle size={14} />
              </div>
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Needs Action Today</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">
                  {urgentInsights.length}
                </div>
                <p className="text-[12px] text-[var(--fw-text-secondary)] font-[500]">Urgent Alerts</p>
              </div>
              <div className="text-right">
                <div className="text-[16px] font-[600] text-[var(--fw-red)] font-mono leading-none mb-[4px]">
                  ${urgentValue.toLocaleString()}
                </div>
                <p className="text-[12px] text-[var(--fw-text-muted)]">Value at Risk / Day</p>
              </div>
            </div>
          </div>

          {/* Review Card */}
          <div 
            onClick={() => navigate('/insights')}
            className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] hover:shadow-[var(--fw-shadow-md)] transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-[6px] mb-[12px]">
              <div className="bg-[var(--fw-amber-bg)] text-[var(--fw-amber)] rounded-[4px] p-[4px]">
                <Info size={14} />
              </div>
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Worth Reviewing</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">
                  {reviewInsights.length}
                </div>
                <p className="text-[12px] text-[var(--fw-text-secondary)] font-[500]">Pending Reviews</p>
              </div>
              <div className="text-right">
                <div className="text-[16px] font-[600] text-[var(--fw-amber)] font-mono leading-none mb-[4px]">
                  ${reviewValue.toLocaleString()}
                </div>
                <p className="text-[12px] text-[var(--fw-text-muted)]">Inefficiency / Day</p>
              </div>
            </div>
          </div>

          {/* Opportunity Card */}
          <div 
            onClick={() => navigate('/insights')}
            className="bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px] shadow-[var(--fw-shadow-sm)] hover:shadow-[var(--fw-shadow-md)] transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-[6px] mb-[12px]">
              <div className="bg-[var(--fw-green-bg)] text-[var(--fw-green)] rounded-[4px] p-[4px]">
                <TrendingUp size={14} />
              </div>
              <span className="text-[13px] font-[600] text-[var(--fw-text-primary)]">Growth Opportunities</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[28px] font-[700] text-[var(--fw-text-primary)] font-mono leading-none mb-[4px]">
                  {opportunityInsights.length}
                </div>
                <p className="text-[12px] text-[var(--fw-text-secondary)] font-[500]">Opportunities</p>
              </div>
              <div className="text-right">
                <div className="text-[16px] font-[600] text-[var(--fw-green)] font-mono leading-none mb-[4px]">
                  ${opportunityValue.toLocaleString()}
                </div>
                <p className="text-[12px] text-[var(--fw-text-muted)]">Potential Upside</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
