import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ChevronDown, Download } from 'lucide-react';

export const ADMIN_EASE = [0.16, 1, 0.3, 1] as const;

export const ADMIN_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 36,
  mass: 0.7,
};

/**
 * Smooth compositor-friendly numeric count-up respecting prefers-reduced-motion.
 */
export const AnimatedCounter: React.FC<{
  value: number;
  className?: string;
  durationMs?: number;
}> = ({ value, className = '', durationMs = 460 }) => {
  const [display, setDisplay] = useState<number>(value);
  const prevRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !Number.isFinite(value)) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }

    const from = prevRef.current;
    const to = value;
    if (from === to) return;

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out settling
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = to;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs]);

  return <span className={`tabular-nums ${className}`}>{display.toLocaleString()}</span>;
};

const STATUS_TONE: Record<string, string> = {
  New: 'text-[#ff6a00]',
  Open: 'text-[#ff6a00]',
  'In Progress': 'text-[#ff8533]',
  Pending: 'text-amber-300',
  Reviewing: 'text-amber-300',
  Reviewed: 'text-amber-300',
  Contacted: 'text-amber-200',
  'On Hold': 'text-amber-300',
  Interviewing: 'text-amber-300',
  Qualified: 'text-emerald-400',
  'Proposal Sent': 'text-sky-300',
  Confirmed: 'text-emerald-400',
  Completed: 'text-emerald-400',
  Resolved: 'text-emerald-400',
  Hired: 'text-emerald-400',
  Healthy: 'text-emerald-400',
  Configured: 'text-emerald-400',
  High: 'text-red-400',
  Cancelled: 'text-red-400',
  Rejected: 'text-red-400',
  Required: 'text-amber-300',
  Attention: 'text-amber-300',
  Medium: 'text-amber-300',
  Low: 'text-slate-400',
  Closed: 'text-slate-500',
};

/**
 * Unboxed typographic status label — zero pill clutter, paired with explicit text.
 */
export const StatusText: React.FC<{ status?: string; className?: string }> = ({
  status = 'New',
  className = '',
}) => {
  const tone = STATUS_TONE[status] || 'text-slate-300';
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap ${tone} ${className}`}
    >
      {status}
    </span>
  );
};

/**
 * Minimalist borderless status selector for dense data tables.
 */
export const StatusSelect: React.FC<{
  value: string;
  options: readonly string[];
  onChange: (next: string) => void;
  disabled?: boolean;
  ariaLabel?: string;
}> = ({ value, options, onChange, disabled = false, ariaLabel = 'Update status' }) => {
  const tone = STATUS_TONE[value] || 'text-slate-200';
  return (
    <div
      className="relative inline-flex items-center group"
      onClick={(e) => e.stopPropagation()}
    >
      <select
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none bg-transparent pr-5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ff6a00] disabled:opacity-50 transition-colors ${tone}`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#0a0a0a] text-slate-100">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-[#ff6a00] pointer-events-none absolute right-0 transition-colors" />
    </div>
  );
};

/**
 * Editorial hairline toolbar with search, filter controls, and CSV export.
 */
export const AdminToolbar: React.FC<{
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  resultCount?: number;
  totalCount?: number;
  onExportCsv?: () => void;
  exportDisabled?: boolean;
  filters?: React.ReactNode;
  extra?: React.ReactNode;
}> = ({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  resultCount,
  totalCount,
  onExportCsv,
  exportDisabled,
  filters,
  extra,
}) => (
  <div className="border-b border-white/[0.08] pb-4 flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
    <div className="flex-1 flex items-center gap-3 min-w-0">
      <Search className="w-4 h-4 text-slate-500 shrink-0" />
      <input
        type="text"
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-1.5 font-normal"
      />
      {searchValue && (
        <button
          type="button"
          onClick={() => onSearchChange('')}
          aria-label="Clear search"
          className="p-1 text-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>

    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0">
      {filters}
      {typeof resultCount === 'number' && typeof totalCount === 'number' && (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 tabular-nums whitespace-nowrap">
          {resultCount} / {totalCount}
        </span>
      )}
      {extra}
      {onExportCsv && (
        <button
          type="button"
          onClick={onExportCsv}
          disabled={exportDisabled}
          className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-[#ff6a00] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0 py-1"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      )}
    </div>
  </div>
);

/**
 * Clean hairline filter dropdown used inside AdminToolbar.
 */
export const AdminFilterSelect: React.FC<{
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: Array<{ value: string; label: string }>;
}> = ({ value, onChange, label, options }) => (
  <label className="relative inline-flex items-center gap-1.5 cursor-pointer group">
    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 whitespace-nowrap">
      {label}
    </span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none bg-transparent pr-4 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ff6a00] cursor-pointer"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-[#0a0a0a] text-slate-100">
          {o.label}
        </option>
      ))}
    </select>
    <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-[#ff6a00] pointer-events-none absolute right-0 transition-colors" />
  </label>
);

/**
 * Loading skeleton rows matching hairline table row heights.
 */
export const AdminSkeletonRows: React.FC<{ rows?: number; cols?: number }> = ({
  rows = 6,
  cols = 5,
}) => (
  <div className="divide-y divide-white/[0.06]">
    {Array.from({ length: rows }).map((_, rIdx) => (
      <div
        key={rIdx}
        className="grid gap-4 py-4 px-2 animate-pulse"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cols }).map((__, cIdx) => (
          <div
            key={cIdx}
            className="h-3 bg-white/[0.06]"
            style={{ width: cIdx === 0 ? '72%' : cIdx === cols - 1 ? '45%' : '60%' }}
          />
        ))}
      </div>
    ))}
  </div>
);

/**
 * Empty state with calm editorial typography and optional clear/action button.
 */
export const AdminEmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="py-20 px-6 text-center space-y-3 border-b border-white/[0.06]">
    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
      No matching records
    </p>
    <h3 className="text-xl font-light tracking-[-0.02em] text-white">{title}</h3>
    <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">{description}</p>
    {actionLabel && onAction && (
      <div className="pt-2">
        <button
          type="button"
          onClick={onAction}
          className="admin-underline-btn font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white cursor-pointer py-1"
        >
          {actionLabel}
        </button>
      </div>
    )}
  </div>
);

/**
 * Smooth spring-driven slide-over detail drawer matching WAL GROUPS obsidian design.
 */
export const AdminDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  subtitle?: string;
  wide?: boolean;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  isOpen,
  onClose,
  eyebrow,
  title,
  subtitle,
  wide = false,
  headerRight,
  footer,
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: ADMIN_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 h-full w-full ${
              wide ? 'max-w-2xl' : 'max-w-xl'
            } bg-[#060606] border-l border-white/[0.1] flex flex-col shadow-[-24px_0_80px_rgba(0,0,0,0.85)]`}
          >
            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-white/[0.08] flex items-start justify-between gap-4 shrink-0">
              <div className="min-w-0 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ff6a00] truncate">
                  {eyebrow}
                </p>
                <h2 className="text-2xl font-light tracking-[-0.025em] text-white leading-tight break-words">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-xs text-slate-400 leading-relaxed">{subtitle}</p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {headerRight}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 sm:px-8 py-6 space-y-7 custom-scrollbar"
            >
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="px-6 sm:px-8 py-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 shrink-0 bg-[#040404]">
                {footer}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/**
 * Clean hairline key-value metadata row inside drawers (no nested cards).
 */
export const AdminMetaGrid: React.FC<{
  columns?: 2 | 3;
  children: React.ReactNode;
}> = ({ columns = 2, children }) => (
  <div
    className={`grid grid-cols-1 ${
      columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
    } gap-x-6 gap-y-5 pb-6 border-b border-white/[0.08]`}
  >
    {children}
  </div>
);

export const AdminMetaField: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => (
  <div className="space-y-1 min-w-0">
    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
      {label}
    </div>
    <div className="text-sm text-slate-200 break-words">{children}</div>
  </div>
);

export const AdminSectionHeading: React.FC<{
  index?: string;
  title: string;
  right?: React.ReactNode;
}> = ({ index, title, right }) => (
  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/[0.08]">
    <div className="flex items-baseline gap-3 min-w-0">
      {index && (
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums shrink-0">
          {index}
        </span>
      )}
      <h3 className="text-sm font-medium text-white tracking-[-0.01em] truncate">{title}</h3>
    </div>
    {right && <div className="shrink-0">{right}</div>}
  </div>
);
