import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`
}

export function formatROAS(value: number): string {
  return `${value.toFixed(1)}x`
}

export function formatNumber(value: number, compact = false): string {
  if (compact) {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value)
  }
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'RED': return 'var(--color-severity-red)'
    case 'AMBER': return 'var(--color-severity-amber)'
    case 'GREEN': return 'var(--color-severity-green)'
    case 'BLUE': return 'var(--color-severity-blue)'
    default: return 'var(--color-text-tertiary)'
  }
}

export function getSeverityTintClass(severity: string): string {
  switch (severity) {
    case 'RED': return 'severity-red-tint'
    case 'AMBER': return 'severity-amber-tint'
    case 'GREEN': return 'severity-green-tint'
    case 'BLUE': return 'severity-blue-tint'
    default: return ''
  }
}
