import { InsightCard } from '../components/insights/InsightCard';
import { useInsights } from '../hooks/useInsights';
import { briefItems } from '../data/mockData';
import { AlertTriangle, Filter } from 'lucide-react';
import { useState } from 'react';
import type { Severity } from '../types';

export function InsightsPage() {
  const { insights, executeAction, snoozeInsight, ignoreInsight, undoAction, canUndo } =
    useInsights();
  const [filter, setFilter] = useState<Severity | 'ALL'>('ALL');

  const previews = Object.fromEntries(
    briefItems.map((b) => [b.insight.id, b.actionPreview])
  );

  const filtered =
    filter === 'ALL' ? insights : insights.filter((i) => i.severity === filter);

  const severityCounts = {
    RED: insights.filter((i) => i.severity === 'RED').length,
    AMBER: insights.filter((i) => i.severity === 'AMBER').length,
    GREEN: insights.filter((i) => i.severity === 'GREEN').length,
    BLUE: insights.filter((i) => i.severity === 'BLUE').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Insights Engine</h1>
          <p className="text-sm text-gray-500 mt-1">
            {insights.filter((i) => i.status === 'active').length} active insights across
            all campaigns
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1">
          <Filter className="w-4 h-4 text-gray-400 ml-2" />
          {(['ALL', 'RED', 'AMBER', 'BLUE'] as const).map((sev) => (
            <button
              key={sev}
              onClick={() => setFilter(sev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                filter === sev
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {sev}
              {sev !== 'ALL' && (
                <span className="ml-1 text-xs opacity-60">
                  ({severityCounts[sev]})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Alert banner */}
      {insights.filter((i) => i.severity === 'RED' && i.status === 'active').length >
        0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">
              {insights.filter((i) => i.severity === 'RED' && i.status === 'active').length}{' '}
              critical issues require immediate attention
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              Estimated combined impact: $
              {insights
                .filter((i) => i.severity === 'RED' && i.status === 'active')
                .reduce((sum, i) => sum + i.dollarImpact, 0)
                .toLocaleString()}
              /day
            </p>
          </div>
        </div>
      )}

      {/* Insight cards */}
      <div className="space-y-4">
        {filtered.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            preview={previews[insight.id]}
            onExecute={executeAction}
            onSnooze={snoozeInsight}
            onIgnore={ignoreInsight}
            onUndo={undoAction}
            canUndo={canUndo(insight.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500">No insights matching this filter.</p>
        </div>
      )}
    </div>
  );
}
