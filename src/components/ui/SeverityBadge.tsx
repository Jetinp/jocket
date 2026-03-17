import { severityColor } from '../../utils/format';

interface SeverityBadgeProps {
  severity: string;
  className?: string;
}

export function SeverityBadge({ severity, className = '' }: SeverityBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${className}`}>
      <span className={`w-2.5 h-2.5 rounded-full ${severityColor(severity)}`} />
      <span className="text-gray-700 uppercase tracking-wide">{severity}</span>
    </span>
  );
}
