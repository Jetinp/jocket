import React from 'react'
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts'
import { ArrowUp, ArrowDown, Minus, Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DashboardMetric } from '@/types'
import { cn, formatCurrency, formatNumber, formatROAS, formatPercent } from '@/lib/utils'

interface MetricCardProps {
  metric: DashboardMetric
  className?: string
}

function formatValue(value: number, format: string): string {
  switch (format) {
    case 'currency': return formatCurrency(value, value >= 10000)
    case 'percent': return `${value.toFixed(2)}%`
    case 'roas': return formatROAS(value)
    case 'number': return formatNumber(value, value >= 10000)
    default: return value.toString()
  }
}

export function MetricCard({ metric, className }: MetricCardProps) {
  const isPositiveTrend = metric.isGood !== undefined
    ? metric.isGood
    : metric.trend === 'up'

  const trendIcon = metric.trend === 'up' ? <ArrowUp size={12} strokeWidth={2.5} /> : metric.trend === 'down' ? <ArrowDown size={12} strokeWidth={2.5} /> : <Minus size={12} />

  const trendColorClass = isPositiveTrend
    ? 'text-[var(--fw-green)]'
    : 'text-[var(--fw-red)]'

  const strokeColor = isPositiveTrend ? '#25C16F' : '#E2453C'
  const fillColor = isPositiveTrend ? 'rgba(37,193,111,0.08)' : 'rgba(226,69,60,0.08)'

  return (
    <div className={cn(
      'bg-[var(--fw-bg-surface)] border border-[var(--fw-border)] rounded-[8px] p-[16px_20px_48px] relative overflow-hidden flex flex-col',
      className
    )}>
      {/* Header Row (Label + Badge) */}
      <div className="flex items-start justify-between mb-[6px] z-10 w-full">
        <div className="flex items-center gap-[6px] min-w-0">
          <span className="text-[11px] font-[600] text-[var(--fw-text-muted)] uppercase tracking-wide truncate" title={metric.label}>{metric.label}</span>
          {metric.tooltip && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Info size={14} className="text-[var(--fw-text-muted)] hover:text-[var(--fw-text-primary)] transition-colors cursor-help shrink-0" />
              </TooltipTrigger>
              <TooltipContent className="bg-[#1A1C1E] text-white text-[12px] max-w-[220px] p-[8px_12px] rounded-[6px] shadow-[var(--fw-shadow-md)] border-none z-[9999]">
                <p className="text-center leading-relaxed">{metric.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Top Right Anomaly Badge */}
        {metric.anomaly && (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="bg-[var(--fw-red-bg)] text-[var(--fw-red)] text-[10px] font-[700] rounded-full px-[8px] py-[2px] border border-[#F5A8A4] cursor-help shrink-0 ml-[8px]">
                ANOMALY
              </div>
            </TooltipTrigger>
            <TooltipContent className="bg-[#1A1C1E] text-white text-[12px] p-[8px_12px] rounded-[6px] shadow-[var(--fw-shadow-md)] border-none z-[9999]" sideOffset={5}>
              <p className="max-w-[200px] leading-relaxed">
                {metric.anomaly}
              </p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Metric Value */}
      <div className="text-[26px] font-[700] text-[var(--fw-text-primary)] font-mono font-variant-numeric tabular-nums m-[6px_0] z-10">
        {formatValue(metric.value, metric.format)}
      </div>
      
      {/* Trend Row */}
      <div className="flex items-center gap-[6px] z-10">
        <div className={cn('flex items-center gap-[4px] text-[12px] font-[500]', trendColorClass)}>
          {trendIcon}
          {formatPercent(metric.change)}
        </div>
        <span className="text-[11px] text-[var(--fw-text-muted)]">vs last week</span>
      </div>

      {/* Sparkline */}
      <div className="absolute bottom-0 left-0 right-0 h-[48px] pointer-events-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={metric.sparkline} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <YAxis domain={['dataMin', 'dataMax']} hide={true} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={strokeColor}
              strokeWidth={1.5}
              fill={fillColor}
              fillOpacity={1}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
