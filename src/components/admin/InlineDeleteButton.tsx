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
 * Editorial two-step inline delete control replacing native window.confirm() dialogs.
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
        className="inline-flex items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-400 hover:text-red-300 underline underline-offset-4 transition-colors cursor-pointer disabled:opacity-50"
        >
          Confirm
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => setConfirming(false)}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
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
        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-red-400 transition-colors cursor-pointer disabled:opacity-50 py-1"
      >
        <Trash2 className="w-3.5 h-3.5" />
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
      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer disabled:opacity-50"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  );
};
