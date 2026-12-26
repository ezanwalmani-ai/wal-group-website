import React from 'react';
import { Menu, RefreshCw, Search } from 'lucide-react';
import { AdminTab } from './AdminSidebar';

interface HeaderProps {
  currentTab: AdminTab;
  onOpenMobileSidebar: () => void;
  onRefreshData?: () => void;
  isRefreshing?: boolean;
  onOpenCommandPalette: () => void;
  navigate: (path: string) => void;
}

const TAB_TITLES: Record<AdminTab, { title: string; section: string }> = {
  dashboard: { title: 'Executive Overview', section: 'Overview' },
  analytics: { title: 'Website Analytics', section: 'Overview' },
  contacts: { title: 'Contacts', section: 'Operations' },
  leads: { title: 'Leads', section: 'Operations' },
  'website-projects': { title: 'Website Projects', section: 'Operations' },
  jobs: { title: 'Job Applications', section: 'Operations' },
  bookings: { title: 'Bookings', section: 'Operations' },
  tickets: { title: 'Support Tickets', section: 'Operations' },
  settings: { title: 'Settings', section: 'System' },
};

export const AdminHeader: React.FC<HeaderProps> = ({
  currentTab,
  onOpenMobileSidebar,
  onRefreshData,
  isRefreshing = false,
  onOpenCommandPalette,
}) => {
  const currentInfo = TAB_TITLES[currentTab] || { title: 'Console', section: 'Admin' };

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-black/80 backdrop-blur-xl border-b border-white/[0.08] px-5 sm:px-8 flex items-center justify-between gap-4 shrink-0">
      {/* Left Zone: Mobile Toggle + Breadcrumb & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation"
          className="lg:hidden p-2 -ml-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500 whitespace-nowrap">
            <span>{currentInfo.section}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#ff6a00]">{currentInfo.title}</span>
          </div>
          <h1 className="text-lg sm:text-xl font-light tracking-[-0.025em] text-white truncate">
            {currentInfo.title}
          </h1>
        </div>
      </div>

      {/* Right Zone: Command Palette Trigger + Refresh */}
      <div className="flex items-center gap-4 sm:gap-6 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5"
          title="Quick jump (Ctrl+K / ⌘K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.2em]">
            Jump
          </span>
          <kbd className="hidden sm:inline font-mono text-[10px] text-slate-500 border border-white/[0.12] px-1.5 py-0.5 leading-none">
            ⌘K
          </kbd>
        </button>

        {onRefreshData && (
          <button
            type="button"
            onClick={onRefreshData}
            disabled={isRefreshing}
            title="Refresh records"
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-[#ff6a00] cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0 py-1"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#ff6a00]' : ''}`} />
            <span className="hidden sm:inline">{isRefreshing ? 'Syncing' : 'Refresh'}</span>
          </button>
        )}
      </div>
    </header>
  );
};
