import { Sparkles, Clock, Sun, Zap } from 'lucide-react';
import { InsightCard } from '../components/insights/InsightCard';
import { useInsights } from '../hooks/useInsights';
import { briefItems } from '../data/mockData';

export function BriefPage() {
  const { insights, executeAction, snoozeInsight, ignoreInsight, undoAction, canUndo } =
    useInsights();

  const previews = Object.fromEntries(
    briefItems.map((b) => [b.insight.id, b.actionPreview])
  );

  // Merge live insight state with brief items
  const rankedItems = briefItems.map((b) => ({
    ...b,
    insight: insights.find((i) => i.id === b.insight.id) || b.insight,
  }));

  const acted = rankedItems.filter((b) => b.insight.status === 'acted').length;
  const total = rankedItems.length;

  return (
    <div className="space-y-6">
      {/* Brief header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-medium mb-3">
          <Sun className="w-4 h-4" />
          <span>MORNING BRIEF</span>
          <span className="text-indigo-400">•</span>
          <span>Monday, March 16, 2026</span>
          <span className="text-indigo-400">•</span>
          <Clock className="w-3 h-3" />
          <span>Generated at 6:45 AM</span>
        </div>

        <h1 className="text-2xl font-bold mb-2">
          Good morning, Sarah
          <Sparkles className="w-5 h-5 inline-block ml-2 text-amber-400" />
        </h1>
        <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
          Here are the {total} things you need to act on today, ranked by dollar impact.
          {acted > 0 && (
            <span className="text-green-400 ml-1">
              You've completed {acted} of {total} actions.
            </span>
          )}
        </p>

        {/* Quick stats */}
        <div className="flex gap-6 mt-5">
          <div>
            <div className="text-xs text-slate-400">Critical Issues</div>
            <div className="text-lg font-bold text-red-400">
              {rankedItems.filter((b) => b.insight.severity === 'RED').length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Total At Risk</div>
            <div className="text-lg font-bold text-amber-400">
              $
              {rankedItems
                .filter((b) => b.insight.status === 'active')
                .reduce((s, b) => s + b.insight.dollarImpact, 0)
                .toLocaleString()}
              /day
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Opportunities</div>
            <div className="text-lg font-bold text-blue-400">
              {rankedItems.filter((b) => b.insight.severity === 'BLUE').length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Actions Taken</div>
            <div className="text-lg font-bold text-green-400">
              {acted}/{total}
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
        <Zap className="w-5 h-5 text-amber-500" />
        <div className="flex-1">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600 font-medium">Today's Progress</span>
            <span className="text-gray-500">
              {acted}/{total} actions completed
            </span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${(acted / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Brief items */}
      <div className="space-y-4">
        {rankedItems.map((item) => (
          <InsightCard
            key={item.insight.id}
            insight={item.insight}
            preview={previews[item.insight.id]}
            rank={item.rank}
            onExecute={executeAction}
            onSnooze={snoozeInsight}
            onIgnore={ignoreInsight}
            onUndo={undoAction}
            canUndo={canUndo(item.insight.id)}
          />
        ))}
      </div>
    </div>
  );
}
