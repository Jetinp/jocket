import * as React from 'react'
import { cn } from '@/lib/utils'

function Progress({ value = 0, className, indicatorClassName }: { value?: number; className?: string; indicatorClassName?: string }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-overlay)]', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500 ease-out', indicatorClassName || 'bg-[var(--color-brand-primary)]')}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

export { Progress }
