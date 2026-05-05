import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-surface-overlay)] text-[var(--color-text-secondary)]',
        red: 'bg-[var(--color-severity-red-bg)] text-[var(--color-severity-red)] border border-[var(--color-severity-red)]/20',
        amber: 'bg-[var(--color-severity-amber-bg)] text-[var(--color-severity-amber)] border border-[var(--color-severity-amber)]/20',
        green: 'bg-[var(--color-severity-green-bg)] text-[var(--color-severity-green)] border border-[var(--color-severity-green)]/20',
        blue: 'bg-[var(--color-severity-blue-bg)] text-[var(--color-severity-blue)] border border-[var(--color-severity-blue)]/20',
        outline: 'border border-[var(--color-surface-border-strong)] text-[var(--color-text-secondary)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export function SeverityBadge({ severity, className }: { severity: string; className?: string }) {
  const config: Record<string, { variant: 'red' | 'amber' | 'green' | 'blue'; label: string }> = {
    RED: { variant: 'red', label: 'Urgent' },
    AMBER: { variant: 'amber', label: 'Review' },
    GREEN: { variant: 'green', label: 'On Track' },
    BLUE: { variant: 'blue', label: 'Opportunity' },
  }
  const { variant, label } = config[severity] || config['RED']
  return (
    <Badge variant={variant} className={cn('uppercase tracking-wider', className)}>
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
        style={{ backgroundColor: `var(--color-severity-${severity.toLowerCase()})` }}
      />
      {label}
    </Badge>
  )
}

export { Badge, badgeVariants }
