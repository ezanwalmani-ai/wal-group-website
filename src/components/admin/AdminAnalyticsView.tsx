import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { adminFetch } from '../../lib/adminApi';
import {
  ADMIN_EASE,
  AdminSectionHeading,
  AnimatedCounter,
  StatusText,
} from './AdminPrimitives';

type AnalyticsRange = '7d' | '30d' | '90d';

interface Ga4Payload {
  configured: boolean;
  measurementIdConfigured?: boolean;
  missingEnv?: string[];
  invalidPropertyId?: boolean;
  message?: string;
  range?: AnalyticsRange;
  generatedAt?: string;
  summary?: {
    totalUsers: number;
    newUsers: number;
    returningUsers: number;
    sessions: number;
    pageViews: number;
    avgEngagementSeconds: number;
    conversions: number;
  };
  daily?: Array<{ date: string; label: string; users: number; pageViews: number }>;
  topPages?: Array<{
    path: string;
    title: string;
    views: number;
    users: number;
    avgEngagementSeconds: number;
  }>;
  trafficSources?: Array<{ name: string; sessions: number; users: number; sharePct: number }>;
  devices?: Array<{ name: string; sessions: number; users: number; sharePct: number }>;
  countries?: Array<{ name: string; sessions: number; users: number; sharePct: number }>;
  events?: Array<{ name: string; count: number; users: number }>;
}

interface AdminAnalyticsViewProps {
  accessToken?: string;
}

function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

function DeviceIcon({ category }: { category: string }) {
  const lower = category.toLowerCase();
  if (lower.includes('mobile')) return <Smartphone className="w-3.5 h-3.5 text-slate-400" />;
  if (lower.includes('tablet')) return <Tablet className="w-3.5 h-3.5 text-slate-400" />;
  return <Monitor className="w-3.5 h-3.5 text-slate-400" />;
}

export const AdminAnalyticsView: React.FC<AdminAnalyticsViewProps> = ({ accessToken }) => {
  const [range, setRange] = useState<AnalyticsRange>('30d');
  const [data, setData] = useState<Ga4Payload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = useCallback(
    async (selectedRange: AnalyticsRange, forceRefresh = false) => {
      if (forceRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const query = forceRefresh
          ? `/api/admin/analytics?range=${selectedRange}&refresh=1`
          : `/api/admin/analytics?range=${selectedRange}`;
        const res = await adminFetch(query, {}, accessToken);
        const json = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(json?.message || 'Unable to load Google Analytics report.');
          setData(null);
          return;
        }
        setData(json as Ga4Payload);
      } catch {
        setError('Network error while contacting the analytics endpoint.');
        setData(null);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchReport(range, false);
  }, [range, fetchReport]);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 border-y border-white/[0.08] divide-y lg:divide-y-0 divide-white/[0.06]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-6 animate-pulse space-y-4 border-r border-white/[0.06]">
              <div className="h-2.5 w-24 bg-white/[0.06]" />
              <div className="h-8 w-20 bg-white/[0.08]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Honest Setup Guide when server-side GA4 credentials are not configured yet
  if (data && !data.configured) {
    const missing = data.missingEnv ?? ['GA4_PROPERTY_ID', 'GA4_CLIENT_EMAIL', 'GA4_PRIVATE_KEY'];
    const envRows = [
      {
        key: 'VITE_GA4_MEASUREMENT_ID',
        role: 'Public browser measurement tag (collects visitor telemetry)',
        connected: Boolean(data.measurementIdConfigured),
        hint: 'Starts with G- from GA4 Admin → Data Streams',
      },
      {
        key: 'GA4_PROPERTY_ID',
        role: 'Server-side numeric Property ID (reads reports into Admin)',
        connected: !missing.includes('GA4_PROPERTY_ID') && !data.invalidPropertyId,
        hint: 'Digits only from GA4 Admin → Property Settings',
      },
      {
        key: 'GA4_CLIENT_EMAIL',
        role: 'Google Cloud service account email (Viewer access in GA4)',
        connected: !missing.includes('GA4_CLIENT_EMAIL'),
        hint: 'Grant Viewer role in GA4 Property Access Management',
      },
      {
        key: 'GA4_PRIVATE_KEY',
        role: 'Service account private key (stored server-side only)',
        connected: !missing.includes('GA4_PRIVATE_KEY'),
        hint: 'Keep strictly in server environment secrets',
      },
    ];

    const configuredCount = envRows.filter((r) => r.connected).length;

    return (
      <div className="space-y-10">
        {/* Editorial Intro */}
        <section className="pb-8 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff6a00]">
              Google Analytics 4 · {configuredCount} of {envRows.length} Connected
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-[-0.03em] text-white leading-[1.08]">
              Connect your GA4 property to stream live traffic here.
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {data.message ||
                'The Admin Analytics endpoint is live and ready. Add your GA4 credentials in environment secrets to display real visitors, traffic sources, devices, and conversions with zero sample data.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchReport(range, true)}
            disabled={refreshing}
            className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white hover:text-[#ff6a00] cursor-pointer py-1 shrink-0 disabled:opacity-40"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#ff6a00]' : ''}`} />
            <span>Check Connection</span>
          </button>
        </section>

        {/* Required Environment Matrix */}
        <section className="space-y-2">
          <AdminSectionHeading index="01" title="Environment Credentials" />
          <div className="divide-y divide-white/[0.06] border-b border-white/[0.06]">
            {envRows.map((row) => (
              <div
                key={row.key}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="font-mono text-xs text-white tracking-[0.04em] break-all">
                    {row.key}
                  </div>
                  <div className="text-sm text-slate-300">{row.role}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    {row.hint}
                  </div>
                </div>
                <StatusText status={row.connected ? 'Configured' : 'Required'} />
              </div>
            ))}
          </div>
        </section>

        {/* Three-Step Setup Strip */}
        <section className="space-y-4">
          <AdminSectionHeading index="02" title="Activation Checklist" />
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/[0.08] divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {[
              {
                num: '01',
                title: 'Enable GA4 Data API',
                body: 'In Google Cloud Console, enable the Google Analytics Data API and create a service account JSON key.',
              },
              {
                num: '02',
                title: 'Grant Viewer Access',
                body: 'In GA4 Admin → Property Access Management, add the service account email with Viewer permissions.',
              },
              {
                num: '03',
                title: 'Save Secrets & Restart',
                body: 'Add the four environment variables in Settings → Secrets. Private keys remain strictly server-side.',
              },
            ].map((step) => (
              <div key={step.num} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2">
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#ff6a00] tabular-nums">
                  {step.num}
                </div>
                <h3 className="text-base font-light tracking-[-0.015em] text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Protected behind authenticated admin session · Read-only GA4 scope
          </span>
          <a
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1"
          >
            <span>Open Google Analytics</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 border-y border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-base font-light text-white">Unable to fetch analytics report</h3>
            <p className="text-xs text-slate-400">{error}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => fetchReport(range, true)}
          className="admin-underline-btn font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1 cursor-pointer shrink-0"
        >
          Retry Request
        </button>
      </div>
    );
  }

  const summary = data?.summary;
  const daily = data?.daily ?? [];
  const maxDailyViews = Math.max(1, ...daily.map((d) => d.pageViews));

  const kpis: Array<{
    idx: string;
    label: string;
    value?: number;
    text?: string;
  }> = [
    { idx: '01', label: 'Total Visitors', value: summary?.totalUsers ?? 0 },
    { idx: '02', label: 'New Visitors', value: summary?.newUsers ?? 0 },
    { idx: '03', label: 'Returning Visitors', value: summary?.returningUsers ?? 0 },
    { idx: '04', label: 'Page Views', value: summary?.pageViews ?? 0 },
    {
      idx: '05',
      label: 'Avg. Engagement',
      text: formatDuration(summary?.avgEngagementSeconds ?? 0),
    },
    { idx: '06', label: 'Conversions', value: summary?.conversions ?? 0 },
  ];

  return (
    <div className="space-y-10">
      {/* Header & Range Switcher */}
      <div className="pb-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
            Live GA4 Telemetry
            {data?.generatedAt
              ? ` · Updated ${new Date(data.generatedAt).toLocaleTimeString()}`
              : ''}
          </p>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.03em] text-white">
            Audience &amp; Acquisition
          </h2>
        </div>

        <div className="flex items-center gap-6">
          <div className="inline-flex items-center gap-4">
            {(['7d', '30d', '90d'] as AnalyticsRange[]).map((opt) => {
              const active = range === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setRange(opt)}
                  className={`relative pb-1 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    active ? 'text-[#ff6a00]' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {opt.toUpperCase()}
                  {active && (
                    <motion.span
                      layoutId="admin-analytics-range"
                      transition={{ duration: 0.28, ease: ADMIN_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-[#ff6a00]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => fetchReport(range, true)}
            disabled={refreshing}
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-[#ff6a00] cursor-pointer disabled:opacity-40 py-1"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin text-[#ff6a00]' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* 2x3 Hairline KPI Matrix */}
      <div className="grid grid-cols-2 lg:grid-cols-3 border-b border-white/[0.08]">
        {kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className={`admin-kpi-cell relative p-6 sm:p-7 border-white/[0.08] transition-colors hover:bg-white/[0.02] ${
              i % 2 === 1 ? 'border-l lg:border-l' : ''
            } ${i % 3 !== 0 ? 'lg:border-l' : 'lg:border-l-0'} ${
              i >= 2 ? 'border-t' : ''
            } ${i >= 3 ? 'lg:border-t' : 'lg:border-t-0'}`}
          >
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                {kpi.label}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#ff6a00]/80 tabular-nums">
                {kpi.idx}
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-light tracking-[-0.03em] text-white tabular-nums">
              {typeof kpi.value === 'number' ? (
                <AnimatedCounter value={kpi.value} />
              ) : (
                <span>{kpi.text}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Daily Traffic Hairline Bar Chart */}
      <section className="space-y-4">
        <AdminSectionHeading
          index="01"
          title="Daily Page Views"
          right={
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 tabular-nums">
              {summary?.sessions.toLocaleString() ?? 0} total sessions
            </span>
          }
        />

        {daily.length === 0 ? (
          <p className="text-xs text-slate-500 py-10 text-center border-b border-white/[0.06]">
            No traffic data recorded for this date range yet.
          </p>
        ) : (
          <div className="h-48 flex items-end gap-1.5 overflow-x-auto pb-3 border-b border-white/[0.08]">
            {daily.map((pt, idx) => {
              const heightPct = Math.max(4, Math.round((pt.pageViews / maxDailyViews) * 100));
              return (
                <div
                  key={pt.date}
                  className="flex-1 min-w-[12px] flex flex-col items-center justify-end gap-2 h-full group"
                  title={`${pt.label}: ${pt.pageViews} views · ${pt.users} visitors`}
                >
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.012, 0.35),
                      ease: ADMIN_EASE,
                    }}
                    style={{ height: `${heightPct}%`, transformOrigin: 'bottom' }}
                    className="w-full bg-white/[0.16] group-hover:bg-[#ff6a00] transition-colors"
                  />
                  {daily.length <= 15 && (
                    <span className="font-mono text-[9px] text-slate-500 whitespace-nowrap tabular-nums hidden sm:block">
                      {pt.label.split(' ')[1]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Top Pages & Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <section className="lg:col-span-7 space-y-4">
          <AdminSectionHeading index="02" title="Most Visited Pages & Services" />
          {(data?.topPages ?? []).length === 0 ? (
            <p className="text-xs text-slate-500 py-6">No page views recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    <th className="py-2.5 pr-3 font-normal">Page</th>
                    <th className="py-2.5 px-2 font-normal text-right">Views</th>
                    <th className="py-2.5 px-2 font-normal text-right">Visitors</th>
                    <th className="py-2.5 pl-2 font-normal text-right">Avg Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {(data?.topPages ?? []).map((pg) => (
                    <tr
                      key={`${pg.path}-${pg.title}`}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3 pr-3">
                        <div className="font-mono text-[11px] text-white truncate max-w-[260px]">
                          {pg.path}
                        </div>
                        {pg.title && (
                          <div className="text-xs text-slate-500 truncate max-w-[260px] mt-0.5">
                            {pg.title}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-xs text-white tabular-nums">
                        {pg.views.toLocaleString()}
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-xs text-slate-400 tabular-nums">
                        {pg.users.toLocaleString()}
                      </td>
                      <td className="py-3 pl-2 text-right font-mono text-[11px] text-slate-500 tabular-nums">
                        {formatDuration(pg.avgEngagementSeconds)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 space-y-4">
          <AdminSectionHeading index="03" title="Traffic Sources" />
          {(data?.trafficSources ?? []).length === 0 ? (
            <p className="text-xs text-slate-500 py-6">No traffic source data yet.</p>
          ) : (
            <div className="space-y-4">
              {(data?.trafficSources ?? []).map((src) => (
                <div key={src.name} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-slate-200 truncate">{src.name}</span>
                    <span className="font-mono text-[10px] text-slate-400 tabular-nums shrink-0">
                      {src.sessions.toLocaleString()} ({src.sharePct}%)
                    </span>
                  </div>
                  <div className="h-px w-full bg-white/[0.1] overflow-hidden">
                    <div
                      className="h-full bg-[#ff6a00]"
                      style={{ width: `${Math.min(100, src.sharePct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Devices, Countries & Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-2">
        <section className="space-y-4">
          <AdminSectionHeading index="04" title="Devices" />
          {(data?.devices ?? []).length === 0 ? (
            <p className="text-xs text-slate-500">No device data yet.</p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {(data?.devices ?? []).map((dev) => (
                <div
                  key={dev.name}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 capitalize text-slate-200">
                    <DeviceIcon category={dev.name} />
                    <span>{dev.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-white tabular-nums">
                    {dev.sharePct}%{' '}
                    <span className="text-slate-500">({dev.users.toLocaleString()})</span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <AdminSectionHeading index="05" title="Top Countries" />
          {(data?.countries ?? []).length === 0 ? (
            <p className="text-xs text-slate-500">No location data yet.</p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {(data?.countries ?? []).map((ctry) => (
                <div
                  key={ctry.name}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <span className="text-slate-200 truncate">{ctry.name}</span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                    {ctry.users.toLocaleString()} ({ctry.sharePct}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <AdminSectionHeading index="06" title="Tracked Events" />
          {(data?.events ?? []).length === 0 ? (
            <p className="text-xs text-slate-500">No events recorded yet.</p>
          ) : (
            <div
              data-lenis-prevent
              className="divide-y divide-white/[0.06] max-h-64 overflow-y-auto overscroll-contain pr-1 custom-scrollbar"
            >
              {(data?.events ?? []).map((evt) => (
                <div
                  key={evt.name}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <span className="font-mono text-[11px] text-slate-200 truncate">{evt.name}</span>
                  <span className="font-mono text-[11px] text-[#ff6a00] tabular-nums shrink-0">
                    {evt.count.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
