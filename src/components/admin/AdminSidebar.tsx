import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  BarChart3,
  Mail,
  UserCheck,
  Briefcase,
  Calendar,
  LifeBuoy,
  Settings,
  LogOut,
  ArrowUpRight,
  Loader2,
  X,
  Globe,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../Logo';
import { ADMIN_EASE, ADMIN_SPRING } from './AdminPrimitives';

export type AdminTab =
  | 'dashboard'
  | 'analytics'
  | 'contacts'
  | 'leads'
  | 'website-projects'
  | 'jobs'
  | 'bookings'
  | 'tickets'
  | 'settings';

interface SidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  navigate: (path: string) => void;
  counts?: {
    contacts?: number;
    leads?: number;
    websiteProjects?: number;
    jobs?: number;
    bookings?: number;
    tickets?: number;
  };
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

interface NavGroup {
  label: string;
  items: Array<{
    id: AdminTab;
    label: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
  }>;
}

export const AdminSidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  navigate,
  counts,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        { id: 'dashboard', label: 'Executive Hub', path: '/admin/dashboard', icon: LayoutDashboard },
        { id: 'analytics', label: 'Website Analytics', path: '/admin/analytics', icon: BarChart3 },
      ],
    },
    {
      label: 'Operations',
      items: [
        { id: 'contacts', label: 'Contacts', path: '/admin/contacts', icon: Mail, count: counts?.contacts },
        { id: 'leads', label: 'Leads', path: '/admin/leads', icon: UserCheck, count: counts?.leads },
        {
          id: 'website-projects',
          label: 'Website Projects',
          path: '/admin/website-projects',
          icon: Globe,
          count: counts?.websiteProjects,
        },
        { id: 'jobs', label: 'Job Applications', path: '/admin/jobs', icon: Briefcase, count: counts?.jobs },
        { id: 'bookings', label: 'Bookings', path: '/admin/bookings', icon: Calendar, count: counts?.bookings },
        { id: 'tickets', label: 'Tickets', path: '/admin/tickets', icon: LifeBuoy, count: counts?.tickets },
      ],
    },
    {
      label: 'System',
      items: [{ id: 'settings', label: 'Settings', path: '/admin/settings', icon: Settings }],
    },
  ];

  const handleItemClick = (id: AdminTab, path: string) => {
    onSelectTab(id);
    navigate(path);
    if (onCloseMobile) onCloseMobile();
  };

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } catch (err) {
      console.error('[Supabase Auth] Sign out error:', err);
    } finally {
      setSigningOut(false);
      navigate('/admin');
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpenMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Architectural Obsidian Sidebar Rail */}
      <aside
        data-lenis-prevent
        className={`
          fixed top-0 bottom-0 left-0 z-50 w-64 h-[100dvh] bg-[#050505] border-r border-white/[0.08] flex flex-col
          transition-transform duration-300 ease-out lg:translate-x-0
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Zone */}
        <div className="h-[72px] px-6 border-b border-white/[0.08] flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => handleItemClick('dashboard', '/admin/dashboard')}
            className="flex items-center cursor-pointer focus:outline-none"
          >
            <Logo size="sm" />
          </button>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="lg:hidden p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-5 px-3 space-y-5 custom-scrollbar"
        >
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-0.5">
              <div className="px-3 pb-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-slate-500">
                {group.label}
              </div>

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleItemClick(item.id, item.path)}
                    className={`
                      relative w-full flex items-center justify-between gap-3 px-3 py-2 text-[13px] transition-colors cursor-pointer group
                      ${isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-slate-100 font-normal'}
                    `}
                  >
                    {/* Smooth shared-element active highlight & orange hairline */}
                    {isActive && (
                      <motion.span
                        layoutId="admin-active-nav-bg"
                        transition={ADMIN_SPRING}
                        className="absolute inset-0 bg-white/[0.045]"
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="admin-active-nav-bar"
                        transition={ADMIN_SPRING}
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#ff6a00]"
                        aria-hidden="true"
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isActive ? 'text-[#ff6a00]' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>

                    {typeof item.count === 'number' && (
                      <span
                        className={`relative z-10 font-mono text-[10px] tabular-nums shrink-0 ${
                          isActive ? 'text-[#ff6a00]' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Quiet Footer Account Zone */}
        <div className="p-5 border-t border-white/[0.08] space-y-4 shrink-0">
          <div className="space-y-0.5 min-w-0">
            <div className="font-mono text-[9px] uppercase tracking-[0.26em] text-slate-500">
              Administrator
            </div>
            <div
              className="text-xs text-slate-300 truncate"
              title={user?.email || 'admin@walgroup.com'}
            >
              {user?.email || 'admin@walgroup.com'}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="admin-underline-btn inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span>Public Site</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="admin-underline-btn inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-red-400 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              {signingOut ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <LogOut className="w-3 h-3" />
              )}
              <span>{signingOut ? 'Exiting' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
