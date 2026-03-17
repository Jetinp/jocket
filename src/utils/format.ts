export function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

export function formatNumber(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toFixed(0);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
}

export function severityColor(severity: string): string {
  switch (severity) {
    case 'RED': return 'bg-red-severity';
    case 'AMBER': return 'bg-amber-severity';
    case 'GREEN': return 'bg-green-severity';
    case 'BLUE': return 'bg-blue-severity';
    default: return 'bg-gray-400';
  }
}

export function severityTextColor(severity: string): string {
  switch (severity) {
    case 'RED': return 'text-red-severity';
    case 'AMBER': return 'text-amber-severity';
    case 'GREEN': return 'text-green-severity';
    case 'BLUE': return 'text-blue-severity';
    default: return 'text-gray-400';
  }
}

export function severityBg(severity: string): string {
  switch (severity) {
    case 'RED': return 'bg-red-50 border-red-200';
    case 'AMBER': return 'bg-amber-50 border-amber-200';
    case 'GREEN': return 'bg-green-50 border-green-200';
    case 'BLUE': return 'bg-blue-50 border-blue-200';
    default: return 'bg-gray-50 border-gray-200';
  }
}

export function severityBtnColor(severity: string): string {
  switch (severity) {
    case 'RED': return 'bg-red-600 hover:bg-red-700';
    case 'AMBER': return 'bg-amber-500 hover:bg-amber-600';
    case 'GREEN': return 'bg-green-600 hover:bg-green-700';
    case 'BLUE': return 'bg-blue-600 hover:bg-blue-700';
    default: return 'bg-gray-600 hover:bg-gray-700';
  }
}
