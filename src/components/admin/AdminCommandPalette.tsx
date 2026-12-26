import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  LayoutDashboard,
  BarChart3,
  Mail,
  UserCheck,
  Globe,
  Briefcase,
  Calendar,
  LifeBuoy,
  Settings,
  RefreshCw,
  ExternalLink,
  LogOut,
  CornerDownLeft,
} from 'lucide-react';
import { AdminTab } from './AdminSidebar';
import { ADMIN_EASE } from './AdminPrimitives';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Actions';
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  count?: number;
  action: () => void;
}

interface AdminCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: AdminTab, path: string) => void;
  onRefresh: () => void;
  onNavigatePublic: () => void;
  onSignOut: () => void;
  counts?: {
    contacts?: number;
    leads?: number;
    websiteProjects?: number;
    jobs?: number;
    bookings?: number;
    tickets?: number;
  };
}

export const AdminCommandPalette: React.FC<AdminCommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onRefresh,
  onNavigatePublic,
  onSignOut,
  counts,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'dashboard',
        group: 'Navigation',
        label: 'Overview',
        hint: 'Executive metrics & activity feed',
        icon: LayoutDashboard,
        action: () => onSelectTab('dashboard', '/admin/dashboard'),
      },
      {
        id: 'analytics',
        group: 'Navigation',
        label: 'Website Analytics',
        hint: 'Google Analytics 4 traffic & conversions',
        icon: BarChart3,
        action: () => onSelectTab('analytics', '/admin/analytics'),
      },
      {
        id: 'contacts',
        group: 'Navigation',
        label: 'Contacts',
        hint: 'Public inquiry submissions',
        icon: Mail,
        count: counts?.contacts,
        action: () => onSelectTab('contacts', '/admin/contacts'),
      },
      {
        id: 'leads',
        group: 'Navigation',
        label: 'Leads',
        hint: 'Inbound business pipeline',
        icon: UserCheck,
        count: counts?.leads,
        action: () => onSelectTab('leads', '/admin/leads'),
      },
      {
        id: 'website-projects',
        group: 'Navigation',
        label: 'Website Projects',
        hint: 'Client web design project requests',
        icon: Globe,
        count: counts?.websiteProjects,
        action: () => onSelectTab('website-projects', '/admin/website-projects'),
      },
      {
        id: 'jobs',
        group: 'Navigation',
        label: 'Job Applications',
        hint: 'Candidate profiles & resumes',
        icon: Briefcase,
        count: counts?.jobs,
        action: () => onSelectTab('jobs', '/admin/jobs'),
      },
      {
        id: 'bookings',
        group: 'Navigation',
        label: 'Bookings',
        hint: 'Scheduled discovery consultations',
        icon: Calendar,
        count: counts?.bookings,
        action: () => onSelectTab('bookings', '/admin/bookings'),
      },
      {
        id: 'tickets',
        group: 'Navigation',
        label: 'Tickets',
        hint: 'Client support threads',
        icon: LifeBuoy,
        count: counts?.tickets,
        action: () => onSelectTab('tickets', '/admin/tickets'),
      },
      {
        id: 'settings',
        group: 'Navigation',
        label: 'Settings',
        hint: 'Database collections & SQL schema',
        icon: Settings,
        action: () => onSelectTab('settings', '/admin/settings'),
      },
      {
        id: 'refresh',
        group: 'Actions',
        label: 'Refresh All Records',
        hint: 'Sync latest database entries',
        icon: RefreshCw,
        action: onRefresh,
      },
      {
        id: 'public',
        group: 'Actions',
        label: 'Open Public Website',
        hint: 'Return to walgroup.com storefront',
        icon: ExternalLink,
        action: onNavigatePublic,
      },
      {
        id: 'signout',
        group: 'Actions',
        label: 'Sign Out',
        hint: 'End administrator session',
        icon: LogOut,
        action: onSignOut,
      },
    ],
    [counts, onSelectTab, onRefresh, onNavigatePublic, onSignOut]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: ADMIN_EASE }}
            className="relative z-10 w-full max-w-lg bg-[#080808] border border-white/[0.12] shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#ff6a00] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or action..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 shrink-0">
                ESC
              </span>
            </div>

            {/* Results */}
            <div
              data-lenis-prevent
              className="max-h-[360px] overflow-y-auto overscroll-contain py-2 custom-scrollbar"
            >
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-xs text-slate-500">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  const prev = filtered[idx - 1];
                  const showGroup = !prev || prev.group !== item.group;

                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <div className="px-5 pt-3 pb-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-slate-500">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          item.action();
                          onClose();
                        }}
                        className={`w-full px-5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-white/[0.05] text-white'
                            : 'text-slate-300 hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#ff6a00]' : 'text-slate-500'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-normal truncate">{item.label}</div>
                            <div className="text-[11px] text-slate-500 truncate">{item.hint}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {typeof item.count === 'number' && (
                            <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                              {item.count}
                            </span>
                          )}
                          {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-[#ff6a00]" />}
                        </div>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
