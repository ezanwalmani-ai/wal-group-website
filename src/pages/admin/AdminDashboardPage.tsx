import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { AdminSidebar, AdminTab } from '../../components/admin/AdminSidebar';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { AdminCommandPalette } from '../../components/admin/AdminCommandPalette';
import { ADMIN_EASE } from '../../components/admin/AdminPrimitives';
import { AdminOverviewView } from '../../components/admin/AdminOverviewView';
import { AdminAnalyticsView } from '../../components/admin/AdminAnalyticsView';
import { AdminContactsView, ContactRecord } from '../../components/admin/AdminContactsView';
import { AdminLeadsView, LeadRecord } from '../../components/admin/AdminLeadsView';
import { AdminJobsView, JobAppRecord } from '../../components/admin/AdminJobsView';
import { AdminBookingsView, BookingRecord } from '../../components/admin/AdminBookingsView';
import { AdminTicketsView, TicketRecord } from '../../components/admin/AdminTicketsView';
import { AdminWebsiteProjectsView } from '../../components/admin/AdminWebsiteProjectsView';
import { AdminSettingsView } from '../../components/admin/AdminSettingsView';
import { 
  fetchContactsFromSupabase,
  fetchLeadsFromSupabase,
  fetchJobApplicationsFromSupabase,
  fetchBookingsFromSupabase,
  fetchTicketsFromSupabase,
  fetchWebsiteProjectRequestsFromSupabase,
  fetchDashboardMetrics,
  DashboardMetricsResult,
  WebsiteProjectRequestRecord
} from '../../lib/supabase';
import { adminFetch } from '../../lib/adminApi';

interface Props {
  currentPath: string;
  navigate: (path: string) => void;
}

export const AdminDashboardPage: React.FC<Props> = ({ currentPath, navigate }) => {
  const { user, session, loading: authLoading, signOut } = useAuth();
  
  // Extract active tab from URL path
  const getTabFromPath = (path: string): AdminTab => {
    if (path.includes('/admin/analytics')) return 'analytics';
    if (path.includes('/admin/contacts')) return 'contacts';
    if (path.includes('/admin/leads')) return 'leads';
    if (path.includes('/admin/website-projects')) return 'website-projects';
    if (path.includes('/admin/jobs')) return 'jobs';
    if (path.includes('/admin/bookings')) return 'bookings';
    if (path.includes('/admin/tickets')) return 'tickets';
    if (path.includes('/admin/settings')) return 'settings';
    return 'dashboard';
  };

  const [currentTab, setCurrentTab] = useState<AdminTab>(getTabFromPath(currentPath));
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut for instant command palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync tab state with URL path
  useEffect(() => {
    setCurrentTab(getTabFromPath(currentPath));
  }, [currentPath]);

  // Route protection: if auth state is resolved and no user is signed in, redirect to /admin
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin');
    }
  }, [user, authLoading, navigate]);

  // Data states
  const [metrics, setMetrics] = useState<DashboardMetricsResult | null>(null);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [jobs, setJobs] = useState<JobAppRecord[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [websiteProjects, setWebsiteProjects] = useState<WebsiteProjectRequestRecord[]>([]);

  const [loadingMetrics, setLoadingMetrics] = useState(true);
  const [loadingData, setLoadingData] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Helper to safely read local server fallback records with admin auth token
  const fetchLocalList = useCallback(async (url: string, key: string): Promise<any[]> => {
    try {
      const res = await adminFetch(url, {}, session?.access_token);
      if (!res.ok) return [];
      const json = await res.json();
      return Array.isArray(json?.[key]) ? json[key] : Array.isArray(json?.data) ? json.data : [];
    } catch {
      return [];
    }
  }, [session?.access_token]);

  // Helper to deduplicate Supabase rows and normalized local fallback rows
  const mergeUniqueById = <T extends Record<string, any>>(
    primary: T[],
    fallback: T[],
    fallbackKeyFn?: (item: T) => string
  ): T[] => {
    const seenIds = new Set<string>();
    const seenKeys = new Set<string>();
    const merged: T[] = [];

    for (const item of [...primary, ...fallback]) {
      const id = item.id ? String(item.id) : '';
      const altKey = fallbackKeyFn ? fallbackKeyFn(item) : '';
      if (id && seenIds.has(id)) continue;
      if (!id && altKey && seenKeys.has(altKey)) continue;
      if (id) seenIds.add(id);
      if (altKey) seenKeys.add(altKey);
      merged.push(item);
    }

    return merged;
  };

  // Load all live Supabase records and merge any local server fallback records
  const loadAllData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true);
    else {
      setLoadingMetrics(true);
      setLoadingData(true);
    }

    try {
      const [
        metricsRes,
        contactsRes,
        leadsRes,
        jobsRes,
        bookingsRes,
        ticketsRes,
        websiteProjectsRes,
        localContacts,
        localLeads,
        localJobs,
        localBookings,
        localTickets,
        localProjects
      ] = await Promise.all([
        fetchDashboardMetrics(),
        fetchContactsFromSupabase(),
        fetchLeadsFromSupabase(),
        fetchJobApplicationsFromSupabase(),
        fetchBookingsFromSupabase(),
        fetchTicketsFromSupabase(),
        fetchWebsiteProjectRequestsFromSupabase(),
        fetchLocalList('/api/contacts', 'contacts'),
        fetchLocalList('/api/leads', 'leads'),
        fetchLocalList('/api/careers', 'applications'),
        fetchLocalList('/api/bookings', 'bookings'),
        fetchLocalList('/api/tickets', 'tickets'),
        fetchLocalList('/api/website-project-requests', 'data')
      ]);

      const normalizedContacts: ContactRecord[] = localContacts.map((c: any) => ({
        id: c.id,
        full_name: c.full_name ?? c.fullName ?? '',
        email: c.email ?? '',
        phone: c.phone ?? '',
        company_name: c.company_name ?? c.companyName ?? '',
        subject: c.subject ?? 'General Inquiry',
        message: c.message ?? '',
        status: c.status ?? 'New',
        notes: c.notes,
        created_at: c.created_at ?? c.createdAt ?? new Date().toISOString(),
        target_email: c.target_email ?? c.targetEmail
      }));

      const normalizedLeads: LeadRecord[] = localLeads.map((l: any) => ({
        id: l.id,
        name: l.name ?? l.fullName ?? '',
        company: l.company ?? l.companyName ?? '',
        email: l.email ?? '',
        phone: l.phone ?? '',
        title: l.title ?? l.jobTitle,
        service: l.service ?? (Array.isArray(l.servicesOfInterest) ? l.servicesOfInterest.join(', ') : l.industry),
        source: l.source ?? 'Website Form',
        status: l.status ?? 'New',
        notes: l.notes,
        created_at: l.created_at ?? l.createdAt,
        score: l.score
      }));

      const normalizedJobs: JobAppRecord[] = localJobs.map((j: any) => ({
        id: j.id,
        full_name: j.full_name ?? j.fullName ?? '',
        email: j.email ?? '',
        phone: j.phone ?? '',
        location: j.location,
        linkedin_url: j.linkedin_url ?? j.linkedinUrl,
        position: j.position ?? '',
        experience_years: j.experience_years ?? j.experienceYears,
        current_company: j.current_company ?? j.currentCompany,
        notice_period: j.notice_period ?? j.noticePeriod,
        expected_salary: j.expected_salary ?? j.expectedSalary,
        resume_file_name: j.resume_file_name ?? j.resumeFileName,
        resume_url: j.resume_url ?? j.resumeUrl,
        cover_letter: j.cover_letter ?? j.coverLetter,
        applied_at: j.applied_at ?? j.appliedAt ?? j.createdAt ?? new Date().toISOString(),
        status: j.status ?? 'New',
        notes: j.notes
      }));

      const normalizedBookings: BookingRecord[] = localBookings.map((b: any) => ({
        id: b.id,
        company_name: b.company_name ?? b.companyName ?? '',
        industry: b.industry,
        country: b.country,
        website: b.website,
        company_size: b.company_size ?? b.companySize,
        full_name: b.full_name ?? b.fullName ?? '',
        email: b.email ?? '',
        phone: b.phone ?? '',
        job_title: b.job_title ?? b.jobTitle,
        linkedin: b.linkedin,
        selected_services: b.selected_services ?? b.selectedServices,
        preferred_date: b.preferred_date ?? b.preferredDate ?? '',
        preferred_time: b.preferred_time ?? b.preferredTime ?? '',
        timezone: b.timezone,
        meeting_type: b.meeting_type ?? b.meetingType,
        project_description: b.project_description ?? b.projectDescription,
        current_challenges: b.current_challenges ?? b.currentChallenges,
        expected_team_size: b.expected_team_size ?? b.expectedTeamSize,
        budget: b.budget,
        timeline: b.timeline,
        status: b.status ?? 'Pending',
        meet_link: b.meet_link ?? b.meetLink,
        google_calendar_url: b.google_calendar_url ?? b.googleCalendarUrl,
        notes: b.notes,
        created_at: b.created_at ?? b.createdAt
      }));

      const normalizedTickets: TicketRecord[] = localTickets.map((t: any) => ({
        id: t.id,
        full_name: t.full_name ?? t.fullName ?? '',
        email: t.email ?? '',
        phone: t.phone,
        company_name: t.company_name ?? t.companyName,
        department: t.department ?? 'Technical Support',
        subject: t.subject ?? '',
        priority: t.priority ?? 'Medium',
        message: t.message ?? '',
        status: t.status ?? 'Open',
        messages: t.messages,
        created_at: t.created_at ?? t.createdAt
      }));

      const mergedContacts = mergeUniqueById(
        (contactsRes.data as ContactRecord[]) || [],
        normalizedContacts,
        (c) => `${c.email}|${c.created_at}`
      );
      const mergedLeads = mergeUniqueById(
        (leadsRes.data as LeadRecord[]) || [],
        normalizedLeads
      );
      const mergedJobs = mergeUniqueById(
        (jobsRes.data as JobAppRecord[]) || [],
        normalizedJobs
      );
      const mergedBookings = mergeUniqueById(
        (bookingsRes.data as BookingRecord[]) || [],
        normalizedBookings
      );
      const mergedTickets = mergeUniqueById(
        (ticketsRes.data as TicketRecord[]) || [],
        normalizedTickets
      );
      const mergedProjects = mergeUniqueById(
        (websiteProjectsRes.data as WebsiteProjectRequestRecord[]) || [],
        localProjects as WebsiteProjectRequestRecord[]
      );

      setContacts(mergedContacts);
      setLeads(mergedLeads);
      setJobs(mergedJobs);
      setBookings(mergedBookings);
      setTickets(mergedTickets);
      setWebsiteProjects(mergedProjects);

      setMetrics({
        ...metricsRes,
        contacts: {
          ...metricsRes.contacts,
          count: Math.max(metricsRes.contacts?.count ?? 0, mergedContacts.length),
          error: mergedContacts.length > 0 ? null : metricsRes.contacts?.error
        },
        leads: {
          ...metricsRes.leads,
          count: Math.max(metricsRes.leads?.count ?? 0, mergedLeads.length),
          error: mergedLeads.length > 0 ? null : metricsRes.leads?.error
        },
        jobs: {
          ...metricsRes.jobs,
          count: Math.max(metricsRes.jobs?.count ?? 0, mergedJobs.length),
          error: mergedJobs.length > 0 ? null : metricsRes.jobs?.error
        },
        bookings: {
          ...metricsRes.bookings,
          count: Math.max(metricsRes.bookings?.count ?? 0, mergedBookings.length),
          error: mergedBookings.length > 0 ? null : metricsRes.bookings?.error
        },
        tickets: {
          ...metricsRes.tickets,
          count: Math.max(metricsRes.tickets?.count ?? 0, mergedTickets.length),
          error: mergedTickets.length > 0 ? null : metricsRes.tickets?.error
        },
        websiteProjects: {
          ...metricsRes.websiteProjects,
          count: Math.max(metricsRes.websiteProjects?.count ?? 0, mergedProjects.length),
          error: mergedProjects.length > 0 ? null : metricsRes.websiteProjects?.error
        }
      });
    } catch (err) {
      console.error('[Admin Dashboard Exception] Failed to fetch data:', err);
    } finally {
      setLoadingMetrics(false);
      setLoadingData(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadAllData();
    }
  }, [user, loadAllData]);

  // Combine recent activities from fetched records for the feed
  const generateRecentActivities = () => {
    const activities: Array<{
      id: string;
      type: 'contact' | 'lead' | 'job' | 'booking' | 'ticket';
      title: string;
      subtitle: string;
      timestamp: string;
      rawDate: number;
    }> = [];

    bookings.slice(0, 5).forEach((b) => {
      activities.push({
        id: `b-${b.id}`,
        type: 'booking',
        title: `Meeting Booking: ${b.company_name}`,
        subtitle: `${b.full_name} (${b.email}) • ${b.preferred_date} @ ${b.preferred_time}`,
        timestamp: b.created_at ? new Date(b.created_at).toLocaleDateString() : 'Recent',
        rawDate: b.created_at ? new Date(b.created_at).getTime() : 0
      });
    });

    leads.slice(0, 5).forEach((l) => {
      activities.push({
        id: `l-${l.id}`,
        type: 'lead',
        title: `Lead: ${l.name || 'Visitor'}`,
        subtitle: `${l.company || 'Direct Contact'} • ${l.service || 'Inbound Consultation'}`,
        timestamp: l.created_at ? new Date(l.created_at).toLocaleDateString() : 'Recent',
        rawDate: l.created_at ? new Date(l.created_at).getTime() : 0
      });
    });

    jobs.slice(0, 5).forEach((j) => {
      activities.push({
        id: `j-${j.id}`,
        type: 'job',
        title: `Job Application: ${j.position}`,
        subtitle: `${j.full_name} (${j.location || 'Remote'})`,
        timestamp: j.applied_at ? new Date(j.applied_at).toLocaleDateString() : 'Recent',
        rawDate: j.applied_at ? new Date(j.applied_at).getTime() : 0
      });
    });

    contacts.slice(0, 5).forEach((c) => {
      activities.push({
        id: `c-${c.id || c.email}`,
        type: 'contact',
        title: `Contact: ${c.subject || 'Inquiry'}`,
        subtitle: `From ${c.full_name} (${c.company_name || 'Individual'})`,
        timestamp: c.created_at ? new Date(c.created_at).toLocaleDateString() : 'Recent',
        rawDate: c.created_at ? new Date(c.created_at).getTime() : 0
      });
    });

    tickets.slice(0, 5).forEach((t) => {
      activities.push({
        id: `t-${t.id}`,
        type: 'ticket',
        title: `Support Ticket [${t.id}]: ${t.subject}`,
        subtitle: `${t.full_name} • ${t.department} (${t.priority} Priority)`,
        timestamp: t.created_at ? new Date(t.created_at).toLocaleDateString() : 'Recent',
        rawDate: t.created_at ? new Date(t.created_at).getTime() : 0
      });
    });

    return activities.sort((x, y) => y.rawDate - x.rawDate).slice(0, 10);
  };

  // If auth is still checking, show minimal obsidian loading screen
  if (authLoading) {
    return (
      <div className="admin-shell min-h-screen bg-black flex flex-col items-center justify-center gap-4 text-slate-200">
        <div className="w-6 h-6 border border-white/20 border-t-[#ff6a00] rounded-full animate-spin" />
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
          Verifying Session
        </span>
      </div>
    );
  }

  // If not logged in, return null while useEffect redirects
  if (!user) {
    return null;
  }

  const counts = {
    contacts: metrics?.contacts?.count ?? contacts.length,
    leads: metrics?.leads?.count ?? leads.length,
    websiteProjects: metrics?.websiteProjects?.count ?? websiteProjects.length,
    jobs: metrics?.jobs?.count ?? jobs.length,
    bookings: metrics?.bookings?.count ?? bookings.length,
    tickets: metrics?.tickets?.count ?? tickets.length,
  };

  return (
    <div className="admin-shell min-h-screen bg-black text-slate-100 flex flex-col selection:bg-[#ff6a00] selection:text-black font-sans">
      {/* Sidebar Component */}
      <AdminSidebar
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        navigate={navigate}
        counts={counts}
        isOpenMobile={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area (offset by sidebar on desktop) */}
      <div className="lg:pl-64 flex-1 flex flex-col min-w-0">
        {/* Header */}
        <AdminHeader
          currentTab={currentTab}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onRefreshData={() => loadAllData(true)}
          isRefreshing={isRefreshing}
          onOpenCommandPalette={() => setCommandOpen(true)}
          navigate={navigate}
        />

        {/* Smooth View Cross-Fade Canvas */}
        <main className="flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 max-w-[1400px] w-full mx-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: ADMIN_EASE }}
            >
              {currentTab === 'dashboard' && (
                <AdminOverviewView
                  metrics={metrics}
                  loading={loadingMetrics}
                  onSelectTab={(tab) => setCurrentTab(tab)}
                  navigate={navigate}
                  recentActivities={generateRecentActivities()}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'analytics' && (
                <AdminAnalyticsView accessToken={session?.access_token} />
              )}

              {currentTab === 'contacts' && (
                <AdminContactsView
                  contacts={contacts}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'leads' && (
                <AdminLeadsView
                  leads={leads}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'website-projects' && (
                <AdminWebsiteProjectsView
                  requests={websiteProjects}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'jobs' && (
                <AdminJobsView
                  jobs={jobs}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'bookings' && (
                <AdminBookingsView
                  bookings={bookings}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'tickets' && (
                <AdminTicketsView
                  tickets={tickets}
                  loading={loadingData}
                  onRefresh={() => loadAllData(true)}
                />
              )}

              {currentTab === 'settings' && (
                <AdminSettingsView
                  metrics={metrics}
                  onRefresh={() => loadAllData(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Quick Navigation Command Palette (Cmd/Ctrl+K) */}
      <AdminCommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectTab={(tab, path) => {
          setCurrentTab(tab);
          navigate(path);
        }}
        onRefresh={() => loadAllData(true)}
        onNavigatePublic={() => navigate('/')}
        onSignOut={async () => {
          await signOut();
          navigate('/admin');
        }}
        counts={counts}
      />
    </div>
  );
};
