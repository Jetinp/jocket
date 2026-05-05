import React from 'react'

function getScoreLabel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Excellent', color: '#25C16F' }
  if (score >= 65) return { label: 'Good',      color: '#2563EB' }
  if (score >= 45) return { label: 'Fair',       color: '#F08C00' }
  return                  { label: 'Poor',       color: '#E2453C' }
}

export function ScoreBadge({ score }: { score: number }) {
  const { label, color } = getScoreLabel(score)
  return (
    <span className="inline-flex items-center gap-[6px]">
      <span className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
      <span className="text-[13px] font-[600]" style={{ color }}>{label}</span>
    </span>
  )
}

export function TrendBadge({ direction }: { direction: string }) {
  const icon = direction.toLowerCase().includes('rising') ? '↑' : direction.toLowerCase().includes('declining') ? '↓' : '→'
  return <span className="inline-flex items-center px-[8px] py-[2px] rounded-[4px] text-[11px] font-[600] tracking-[0.02em] bg-[#F5F7FA] text-[#52575C] border border-[#E5E7EB]">Momentum: {direction} {icon}</span>
}
