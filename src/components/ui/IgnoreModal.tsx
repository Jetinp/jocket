import { useState } from 'react';
import { X } from 'lucide-react';
import type { IgnoreReason } from '../../types';

interface IgnoreModalProps {
  onConfirm: (reason: IgnoreReason, customText?: string) => void;
  onCancel: () => void;
}

const REASONS: { value: IgnoreReason; label: string }[] = [
  { value: 'already_handling', label: 'Already handling manually' },
  { value: 'not_relevant', label: 'Not relevant' },
  { value: 'disagree_diagnosis', label: 'Disagree with diagnosis' },
  { value: 'waiting_data', label: 'Waiting for more data' },
  { value: 'custom', label: 'Other (specify)' },
];

export function IgnoreModal({ onConfirm, onCancel }: IgnoreModalProps) {
  const [selected, setSelected] = useState<IgnoreReason | null>(null);
  const [customText, setCustomText] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Why are you ignoring this?</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-2">
          {REASONS.map((r) => (
            <label
              key={r.value}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border transition-colors ${
                selected === r.value
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="reason"
                className="accent-blue-600"
                checked={selected === r.value}
                onChange={() => setSelected(r.value)}
              />
              <span className="text-sm text-gray-700">{r.label}</span>
            </label>
          ))}
          {selected === 'custom' && (
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Tell us more..."
              className="w-full mt-2 p-3 border border-gray-200 rounded-lg text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
        <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm text-gray-600 font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => selected && onConfirm(selected, customText)}
            disabled={!selected}
            className="px-4 py-2 text-sm bg-gray-800 text-white rounded-lg font-medium disabled:opacity-40"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
