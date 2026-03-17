import { X, ArrowRight, Shield } from 'lucide-react';
import type { ActionPreview, Insight } from '../../types';
import { SeverityBadge } from './SeverityBadge';
import { severityBtnColor } from '../../utils/format';

interface ActionConfirmModalProps {
  insight: Insight;
  preview: ActionPreview;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ActionConfirmModal({
  insight,
  preview,
  onConfirm,
  onCancel,
}: ActionConfirmModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <SeverityBadge severity={insight.severity} />
            <h3 className="font-semibold text-gray-900">Confirm Action</h3>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-sm text-gray-700 mb-4 font-medium">
            {insight.recommendedAction}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Current State
              </h4>
              {preview.currentMetrics.map((m) => (
                <div key={m.label} className="flex justify-between py-1">
                  <span className="text-sm text-gray-600">{m.label}</span>
                  <span className="text-sm font-medium text-gray-900">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-3">
                Projected After Action
              </h4>
              {preview.projectedMetrics.map((m) => (
                <div key={m.label} className="flex justify-between py-1">
                  <span className="text-sm text-gray-600">{m.label}</span>
                  <span className="text-sm font-semibold text-green-700">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3 mb-4">
            <Shield className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-blue-800">
                Confidence: {preview.confidence}%. {preview.note}
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Undo available for 30 minutes after execution.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-5 py-2.5 text-sm text-white font-semibold rounded-lg flex items-center gap-2 transition-colors ${severityBtnColor(insight.severity)}`}
          >
            {insight.actionLabel}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
