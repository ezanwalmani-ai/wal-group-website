import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

interface InlineDeleteButtonProps {
  onConfirm: () => void;
  disabled?: boolean;
  label?: string;
  title?: string;
  size?: 'icon' | 'full';
}

/**
 * Reusable two-step inline delete control replacing native window.confirm() dialogs.
 * First click reveals Confirm/Cancel inline; auto-resets after 5 seconds.
 */
export const InlineDeleteButton: React.FC<InlineDeleteButtonProps> = ({
  onConfirm,
  disabled = false,
  label = 'Delete',
  title = 'Delete record',
  size = 'icon',
}) => {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = window.setTimeout(() => setConfirming(false), 5000);
    return () => window.clearTimeout(timer);
  }, [confirming]);

  if (confirming) {
    return (
      <div
        className="inline-flex items-center gap-1"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="px-2 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50"
        >
          Confirm
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => setConfirming(false)}
          className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    );
  }

  if (size === 'full') {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          setConfirming(true);
        }}
        title={title}
        className="py-2.5 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
      >
        <Trash2 className="w-4 h-4" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        setConfirming(true);
      }}
      title={title}
      aria-label={title}
      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer disabled:opacity-50"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  );
};
