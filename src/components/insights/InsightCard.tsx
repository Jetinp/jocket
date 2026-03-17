import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  DollarSign,
  Undo2,
  CheckCircle2,
  AlarmClock,
  XCircle,
} from 'lucide-react';
import type { Insight, ActionPreview, IgnoreReason } from '../../types';
import { SeverityBadge } from '../ui/SeverityBadge';
import { ActionConfirmModal } from '../ui/ActionConfirmModal';
import { IgnoreModal } from '../ui/IgnoreModal';
import { severityBg, severityBtnColor } from '../../utils/format';

interface InsightCardProps {
  insight: Insight;
  preview: ActionPreview;
  rank?: number;
  onExecute: (id: string) => void;
  onSnooze: (id: string) => void;
  onIgnore: (id: string, reason: IgnoreReason) => void;
  onUndo?: (id: string) => void;
  canUndo?: boolean;
}

export function InsightCard({
  insight,
  preview,
  rank,
  onExecute,
  onSnooze,
  onIgnore,
  onUndo,
  canUndo,
}: InsightCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showIgnore, setShowIgnore] = useState(false);

  const isActed = insight.status === 'acted';
  const isSnoozed = insight.status === 'snoozed';
  const isIgnored = insight.status === 'ignored';
  const isDismissed = isSnoozed || isIgnored;

  return (
    <>
      <div
        className={`rounded-xl border transition-all ${
          isDismissed
            ? 'bg-gray-50 border-gray-200 opacity-60'
            : isActed
            ? 'bg-green-50 border-green-200'
            : severityBg(insight.severity)
        }`}
      >
        {/* Collapsed State */}
        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            {rank && (
              <span className="text-lg font-bold text-gray-300 mt-0.5 shrink-0 w-6 text-right">
                {rank}
              </span>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <SeverityBadge severity={insight.severity} />
                {isActed && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Action Taken
                  </span>
                )}
                {isSnoozed && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    <AlarmClock className="w-3 h-3" /> Snoozed 24h
                  </span>
                )}
                {isIgnored && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-200 px-2 py-0.5 rounded-full">
                    <XCircle className="w-3 h-3" /> Ignored
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-2">
                {insight.headline}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  <span className="font-medium text-gray-700">
                    ${insight.dollarImpact.toLocaleString()}
                  </span>{' '}
                  {insight.dollarImpactPeriod}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {insight.timeSensitivity}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isActed && canUndo && onUndo && (
                <button
                  onClick={() => onUndo(insight.id)}
                  className="px-3 py-2 text-xs font-medium text-amber-700 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors flex items-center gap-1"
                >
                  <Undo2 className="w-3 h-3" /> Undo
                </button>
              )}
              {!isActed && !isDismissed && (
                <button
                  onClick={() => setShowConfirm(true)}
                  className={`px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors ${severityBtnColor(insight.severity)}`}
                >
                  {insight.actionLabel}
                </button>
              )}
              <button
                onClick={() => setExpanded(!expanded)}
                className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Expanded State */}
        {expanded && (
          <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 border-t border-gray-100">
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  AI Root Cause
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">{insight.cause}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 flex-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${insight.confidenceScore}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 font-medium">
                    {insight.confidenceScore}% confidence
                  </span>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Projected Outcome
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {insight.projectedOutcome}
                </p>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 mt-3">
                  Recommended Action
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {insight.recommendedAction}
                </p>
              </div>
            </div>

            {!isActed && !isDismissed && (
              <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t border-gray-100">
                <button
                  onClick={() => setShowIgnore(true)}
                  className="text-xs text-gray-400 hover:text-gray-600 font-medium"
                >
                  Ignore
                </button>
                <button
                  onClick={() => onSnooze(insight.id)}
                  className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Snooze 24h
                </button>
                <button
                  onClick={() => setShowConfirm(true)}
                  className={`px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors ${severityBtnColor(insight.severity)}`}
                >
                  {insight.actionLabel}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showConfirm && (
        <ActionConfirmModal
          insight={insight}
          preview={preview}
          onConfirm={() => {
            onExecute(insight.id);
            setShowConfirm(false);
          }}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      {showIgnore && (
        <IgnoreModal
          onConfirm={(reason) => {
            onIgnore(insight.id, reason);
            setShowIgnore(false);
          }}
          onCancel={() => setShowIgnore(false)}
        />
      )}
    </>
  );
}
