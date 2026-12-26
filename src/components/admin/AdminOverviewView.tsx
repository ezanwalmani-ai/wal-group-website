import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { AdminTab } from './AdminSidebar';
import { DashboardMetricsResult } from '../../lib/supabase';
import { useBehavior } from '../../context/BehaviorContext';
import { ADMIN_EASE, AnimatedCounter, AdminSectionHeading } from './AdminPrimitives';

interface OverviewProps {
  metrics: DashboardMetricsResult | null;
  loading: boolean;
  onSelectTab: (tab: AdminTab) => void;
  navigate: (path: string) => void;
  recentActivities: Array<{
    id: string;
    type: 'contact' | 'lead' | 'job' | 'booking' | 'ticket';
    title: string;
    subtitle: string;
    timestamp: string;
  }>;
  onRefresh: () => void;
}

const TYPE_LABEL: Record<string, string> = {
  booking: 'Booking',
  lead: 'Lead',
  job: 'Candidate',
  contact: 'Contact',
  ticket: 'Ticket',
};

const TYPE_TONE: Record<string, string> = {
  booking: 'text-emerald-400',
  lead: 'text-[#ff6a00]',
  job: 'text-amber-300',
  contact: 'text-slate-300',
  ticket: 'text-[#ff8533]',
};

const BAR_COLORS: Record<string, string> = {
  contacts: 'bg-slate-200',
  leads: 'bg-[#ff6a00]',
  'website-projects': 'bg-amber-400',
  jobs: 'bg-slate-500',
  bookings: 'bg-emerald-400',
  tickets: 'bg-white/40',
};

export const AdminOverviewView: React.FC<OverviewProps> = ({
  metrics,
  loading,
  onSelectTab,
  navigate,
  recentActivities,
  onRefresh,
}) => {
  const { behavior, resetContactPreferences } = useBehavior();
  const contactPrefs = behavior.contactPreferences || {
    whatsappClicks: 0,
    emailClicks: 0,
    phoneClicks: 0,
    linkedinClicks: 0,
    instagramClicks: 0,
    totalContactClicks: 0,
    preferredMethod: 'none',
    detailsHistory: [],
  };

  const kpis = [
    {
      id: 'contacts' as AdminTab,
      index: '01',
      label: 'Contacts',
      count: metrics?.contacts?.count ?? 0,
      error: metrics?.contacts?.error,
      detail: 'Public inquiry submissions',
    },
    {
      id: 'leads' as AdminTab,
      index: '02',
      label: 'Leads',
      count: metrics?.leads?.count ?? 0,
      error: metrics?.leads?.error,
      detail: 'Inbound consultation pipeline',
    },
    {
      id: 'website-projects' as AdminTab,
      index: '03',
      label: 'Website Projects',
      count: metrics?.websiteProjects?.count ?? 0,
      error: metrics?.websiteProjects?.error,
      detail: 'Custom web build requests',
    },
    {
      id: 'jobs' as AdminTab,
      index: '04',
      label: 'Job Applications',
      count: metrics?.jobs?.count ?? 0,
      error: metrics?.jobs?.error,
      detail: 'Candidate profiles & resumes',
    },
    {
      id: 'bookings' as AdminTab,
      index: '05',
      label: 'Bookings',
      count: metrics?.bookings?.count ?? 0,
      error: metrics?.bookings?.error,
      detail: 'Scheduled discovery calls',
    },
    {
      id: 'tickets' as AdminTab,
      index: '06',
      label: 'Support Tickets',
      count: metrics?.tickets?.count ?? 0,
      error: metrics?.tickets?.error,
      detail: 'Active client service threads',
    },
  ];

  const totalRecords = kpis.reduce((sum, item) => sum + item.count, 0);
  const totalChannelClicks = contactPrefs.whatsappClicks + contactPrefs.emailClicks;
  const whatsappPct =
    totalChannelClicks > 0
      ? Math.round((contactPrefs.whatsappClicks / totalChannelClicks) * 100)
      : 0;
  const emailPct = totalChannelClicks > 0 ? 100 - whatsappPct : 0;

  const goToTab = (tab: AdminTab) => {
    onSelectTab(tab);
    navigate(`/admin/${tab}`);
  };

  return (
    <div className="space-y-14">
      {/* Editorial Summary Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff6a00]">
            Operations Console
          </p>
          <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.035em] text-white leading-[1.04]">
            Everything across WAL GROUPS in one view.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
            Manage inbound inquiries, client bookings, recruitment candidates, web design
            requests, and support threads without leaving the desk.
          </p>
        </div>

        <div className="flex items-end gap-10 shrink-0">
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
              Total Records
            </div>
            <div className="text-4xl sm:text-5xl font-light tracking-[-0.04em] text-white leading-none">
              {loading ? (
                <span className="text-slate-600">—</span>
              ) : (
                <AnimatedCounter value={totalRecords} />
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goToTab('analytics')}
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white cursor-pointer whitespace-nowrap pb-1.5"
          >
            <span>Analytics</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 2x3 Architectural Hairline KPI Matrix */}
      <section className="space-y-5">
        <AdminSectionHeading
          index="01"
          title="Pipelines"
          right={
            <button
              type="button"
              onClick={onRefresh}
              className="admin-underline-btn font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 hover:text-white cursor-pointer py-0.5"
            >
              Sync Counts
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-white/[0.08]">
          {kpis.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: idx * 0.04, ease: ADMIN_EASE }}
              onClick={() => goToTab(item.id)}
              className="admin-kpi-cell relative group text-left p-6 sm:p-8 border-r border-b border-white/[0.08] bg-transparent hover:bg-white/[0.025] transition-colors cursor-pointer flex flex-col justify-between min-h-[168px]"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500 tabular-nums">
                  {item.index} · {item.label}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-[#ff6a00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              <div className="space-y-2 pt-8">
                {loading ? (
                  <div className="h-10 w-20 bg-white/[0.06] animate-pulse" />
                ) : item.error ? (
                  <div className="font-mono text-[11px] text-amber-300 uppercase tracking-[0.14em]">
                    Check connection
                  </div>
                ) : (
                  <div className="text-4xl sm:text-5xl font-light tracking-[-0.04em] text-white leading-none">
                    <AnimatedCounter value={item.count} />
                  </div>
                )}
                <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                  {item.detail}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Real Record Distribution Bar */}
        {totalRecords > 0 && (
          <div className="pt-4 space-y-3">
            <div className="h-[3px] w-full bg-white/[0.06] flex overflow-hidden">
              {kpis.map((item) => {
                const pct = (item.count / totalRecords) * 100;
                if (pct <= 0) return null;
                return (
                  <div
                    key={item.id}
                    className={`h-full transition-all duration-500 ${BAR_COLORS[item.id]}`}
                    style={{ width: `${pct}%` }}
                    title={`${item.label}: ${item.count} (${Math.round(pct)}%)`}
                  />
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {kpis
                .filter((item) => item.count > 0)
                .map((item) => (
                  <div
                    key={item.id}
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400"
                  >
                    <span className={`w-2 h-[2px] ${BAR_COLORS[item.id]}`} aria-hidden="true" />
                    <span>{item.label}</span>
                    <span className="text-slate-500 tabular-nums">
                      {Math.round((item.count / totalRecords) * 100)}%
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* Split Lower Band: Recent Activity + Channel Preference */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        {/* Recent Activity Feed */}
        <div className="lg:col-span-8 space-y-4">
          <AdminSectionHeading
            index="02"
            title="Recent Activity"
            right={
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 tabular-nums">
                {recentActivities.length} latest
              </span>
            }
          />

          {loading ? (
            <div className="divide-y divide-white/[0.06]">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="py-4 flex justify-between gap-4 animate-pulse">
                  <div className="space-y-2 flex-1">
                    <div className="h-3 w-48 bg-white/[0.06]" />
                    <div className="h-2.5 w-72 max-w-full bg-white/[0.04]" />
                  </div>
                  <div className="h-3 w-16 bg-white/[0.05]" />
                </div>
              ))}
            </div>
          ) : recentActivities.length === 0 ? (
            <div className="py-12 border-b border-white/[0.06] space-y-1.5">
              <p className="text-sm text-slate-300">No submissions recorded yet.</p>
              <p className="text-xs text-slate-500">
                New contacts, leads, bookings, applications, and tickets will appear here as they
                arrive.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06] border-b border-white/[0.06]">
              {recentActivities.map((act) => {
                const tabMap: Record<string, AdminTab> = {
                  booking: 'bookings',
                  lead: 'leads',
                  job: 'jobs',
                  contact: 'contacts',
                  ticket: 'tickets',
                };
                const targetTab = tabMap[act.type] || 'dashboard';

                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => goToTab(targetTab)}
                    className="w-full py-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.025] px-2 -mx-2 transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.2em] shrink-0 ${
                            TYPE_TONE[act.type] || 'text-slate-400'
                          }`}
                        >
                          {TYPE_LABEL[act.type] || act.type}
                        </span>
                        <span className="text-sm text-slate-100 group-hover:text-white truncate">
                          {act.title}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{act.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {act.timestamp}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#ff6a00] transition-colors" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Contact Channel Preferences (Browser Session) */}
        <div className="lg:col-span-4 space-y-5">
          <AdminSectionHeading
            index="03"
            title="Contact Channels"
            right={
              contactPrefs.totalContactClicks > 0 ? (
                <button
                  type="button"
                  onClick={resetContactPreferences}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 hover:text-[#ff6a00] cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              ) : undefined
            }
          />

          <div className="space-y-6">
            <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  WhatsApp Desk
                </div>
                <div className="text-xs text-slate-400 mt-0.5">+91 9481078663</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-light text-white tabular-nums">
                  <AnimatedCounter value={contactPrefs.whatsappClicks} />
                </div>
                <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                  {totalChannelClicks > 0 ? `${whatsappPct}%` : 'clicks'}
                </div>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Email Desk
                </div>
                <div className="text-xs text-slate-400 mt-0.5 truncate max-w-[180px]">
                  thewalgroupinfo@gmail.com
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-light text-white tabular-nums">
                  <AnimatedCounter value={contactPrefs.emailClicks} />
                </div>
                <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                  {totalChannelClicks > 0 ? `${emailPct}%` : 'clicks'}
                </div>
              </div>
            </div>

            {totalChannelClicks > 0 && (
              <div className="h-[3px] w-full bg-white/[0.08] flex overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${whatsappPct}%` }}
                />
                <div
                  className="h-full bg-[#ff6a00] transition-all duration-500"
                  style={{ width: `${emailPct}%` }}
                />
              </div>
            )}

            <p className="text-xs text-slate-500 leading-relaxed">
              {contactPrefs.totalContactClicks > 0
                ? `${contactPrefs.totalContactClicks} total channel clicks recorded in this browser session. Leading channel: ${contactPrefs.preferredMethod}.`
                : 'Counts update as visitors click WhatsApp or email links in this browser session.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
