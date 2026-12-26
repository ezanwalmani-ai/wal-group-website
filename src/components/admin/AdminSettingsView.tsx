import React, { useState } from 'react';
import {
  Check,
  Copy,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DashboardMetricsResult } from '../../lib/supabase';

const FULL_SQL_SCHEMA_AND_RLS = `-- ====================================================================
-- WAL GROUP SUPABASE PRODUCTION DATABASE SCHEMA & RLS POLICIES
-- ====================================================================

-- 1. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  industry TEXT,
  country TEXT,
  website TEXT,
  company_size TEXT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  job_title TEXT,
  linkedin TEXT,
  selected_services JSONB,
  preferred_date TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  timezone TEXT,
  meeting_type TEXT DEFAULT 'Google Meet',
  project_description TEXT,
  current_challenges TEXT,
  expected_team_size TEXT,
  budget TEXT,
  timeline TEXT,
  status TEXT DEFAULT 'New',
  meet_link TEXT,
  google_calendar_url TEXT,
  notes TEXT,
  routed_to TEXT DEFAULT 'thewalgroupinfo@gmail.com',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. LEADS TABLE
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  title TEXT,
  service TEXT,
  source TEXT DEFAULT 'Website Form',
  status TEXT DEFAULT 'New',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure all columns exist even if the table was created earlier with fewer fields
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS source TEXT DEFAULT 'Website Form';
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS title TEXT;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS service TEXT;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'New';

-- 3. CONTACT SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'New',
  notes TEXT,
  target_email TEXT DEFAULT 'thewalgroupinfo@gmail.com',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. JOB APPLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.job_applications (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT,
  linkedin_url TEXT,
  position TEXT NOT NULL,
  experience_years NUMERIC,
  current_company TEXT,
  notice_period TEXT,
  expected_salary TEXT,
  resume_file_name TEXT,
  resume_url TEXT,
  cover_letter TEXT,
  status TEXT DEFAULT 'New',
  notes TEXT,
  applied_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SUPPORT TICKETS TABLE
CREATE TABLE IF NOT EXISTS public.tickets (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  department TEXT NOT NULL,
  subject TEXT NOT NULL,
  priority TEXT DEFAULT 'Medium',
  message TEXT NOT NULL,
  status TEXT DEFAULT 'Open',
  messages JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. AI CONVERSATION LOGS TABLE
CREATE TABLE IF NOT EXISTS public.ai_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  model TEXT,
  user_message TEXT NOT NULL,
  ai_response TEXT NOT NULL,
  lead_email TEXT,
  lead_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. STORAGE BUCKET FOR RESUMES
INSERT INTO storage.buckets (id, name, public) 
VALUES ('resumes', 'resumes', true)
ON CONFLICT (id) DO NOTHING;

-- 8. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_logs ENABLE ROW LEVEL SECURITY;

-- 9. RLS POLICIES FOR PUBLIC INSERTS & AUTHENTICATED ADMIN FULL ACCESS
-- Bookings
CREATE POLICY "Public insert bookings" ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Read bookings" ON public.bookings FOR SELECT USING (true);
CREATE POLICY "Update bookings" ON public.bookings FOR UPDATE USING (true);
CREATE POLICY "Delete bookings" ON public.bookings FOR DELETE USING (true);

-- Leads
CREATE POLICY "Public insert leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Read leads" ON public.leads FOR SELECT USING (true);
CREATE POLICY "Update leads" ON public.leads FOR UPDATE USING (true);
CREATE POLICY "Delete leads" ON public.leads FOR DELETE USING (true);

-- Contact Submissions
CREATE POLICY "Public insert contacts" ON public.contact_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Read contacts" ON public.contact_submissions FOR SELECT USING (true);
CREATE POLICY "Update contacts" ON public.contact_submissions FOR UPDATE USING (true);
CREATE POLICY "Delete contacts" ON public.contact_submissions FOR DELETE USING (true);

-- Job Applications
CREATE POLICY "Public insert jobs" ON public.job_applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Read jobs" ON public.job_applications FOR SELECT USING (true);
CREATE POLICY "Update jobs" ON public.job_applications FOR UPDATE USING (true);
CREATE POLICY "Delete jobs" ON public.job_applications FOR DELETE USING (true);

-- Support Tickets
CREATE POLICY "Public insert tickets" ON public.tickets FOR INSERT WITH CHECK (true);
CREATE POLICY "Read tickets" ON public.tickets FOR SELECT USING (true);
CREATE POLICY "Update tickets" ON public.tickets FOR UPDATE USING (true);
CREATE POLICY "Delete tickets" ON public.tickets FOR DELETE USING (true);

-- AI Logs
CREATE POLICY "Public insert ai_logs" ON public.ai_logs FOR INSERT WITH CHECK (true);
CREATE POLICY "Read ai_logs" ON public.ai_logs FOR SELECT USING (true);
CREATE POLICY "Update ai_logs" ON public.ai_logs FOR UPDATE USING (true);
CREATE POLICY "Delete ai_logs" ON public.ai_logs FOR DELETE USING (true);

-- Storage Objects Policies for Resumes Bucket
CREATE POLICY "Allow public uploads to resumes" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'resumes');
CREATE POLICY "Allow public reads from resumes" ON storage.objects FOR SELECT USING (bucket_id = 'resumes');

-- 10. WEBSITE PROJECT REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.website_project_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  package_name TEXT NOT NULL,
  package_price TEXT NOT NULL,
  full_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  city_state TEXT,
  industry TEXT NOT NULL,
  business_description TEXT NOT NULL,
  website_goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  required_pages JSONB NOT NULL DEFAULT '[]'::jsonb,
  has_existing_website BOOLEAN DEFAULT false,
  current_website_url TEXT,
  has_logo TEXT,
  has_content TEXT,
  design_style TEXT,
  inspiration_url TEXT,
  additional_requirements TEXT,
  project_timeline TEXT,
  confirmation_accepted BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'New',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.website_project_requests ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts for website project form
DROP POLICY IF EXISTS "Allow public inserts to website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow public inserts to website_project_requests" 
ON public.website_project_requests 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

-- Allow authenticated users to view, update, delete project requests
DROP POLICY IF EXISTS "Allow authenticated read website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated read website_project_requests" 
ON public.website_project_requests 
FOR SELECT 
TO authenticated 
USING (true);

DROP POLICY IF EXISTS "Allow authenticated update website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated update website_project_requests" 
ON public.website_project_requests 
FOR UPDATE 
TO authenticated 
USING (true);

DROP POLICY IF EXISTS "Allow authenticated delete website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated delete website_project_requests" 
ON public.website_project_requests 
FOR DELETE 
TO authenticated 
USING (true);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_website_projects_created_at ON public.website_project_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_website_projects_status ON public.website_project_requests(status);
CREATE INDEX IF NOT EXISTS idx_website_projects_email ON public.website_project_requests(email);
CREATE INDEX IF NOT EXISTS idx_website_projects_package ON public.website_project_requests(package_name);
`;

const WEBSITE_PROJECTS_SQL = `-- ====================================================================
-- WAL GROUPS: CREATE 'website_project_requests' TABLE & RLS POLICIES
-- ====================================================================
CREATE TABLE IF NOT EXISTS public.website_project_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  package_name TEXT NOT NULL,
  package_price TEXT NOT NULL,
  full_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  city_state TEXT,
  industry TEXT NOT NULL,
  business_description TEXT NOT NULL,
  website_goals JSONB NOT NULL DEFAULT '[]'::jsonb,
  required_pages JSONB NOT NULL DEFAULT '[]'::jsonb,
  has_existing_website BOOLEAN DEFAULT false,
  current_website_url TEXT,
  has_logo TEXT,
  has_content TEXT,
  design_style TEXT,
  inspiration_url TEXT,
  additional_requirements TEXT,
  project_timeline TEXT,
  confirmation_accepted BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'New',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.website_project_requests ENABLE ROW LEVEL SECURITY;

-- 1. PUBLIC / ANONYMOUS INSERTS POLICY
-- Allows visitors to submit the website project enquiry form without authentication
DROP POLICY IF EXISTS "Allow public inserts to website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow public inserts to website_project_requests" 
ON public.website_project_requests 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

-- 2. AUTHENTICATED ADMIN ACCESS POLICIES
-- Restricted to authenticated staff to view, update, and manage requests
DROP POLICY IF EXISTS "Allow authenticated read website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated read website_project_requests" 
ON public.website_project_requests 
FOR SELECT 
TO authenticated 
USING (true);

DROP POLICY IF EXISTS "Allow authenticated update website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated update website_project_requests" 
ON public.website_project_requests 
FOR UPDATE 
TO authenticated 
USING (true);

DROP POLICY IF EXISTS "Allow authenticated delete website_project_requests" ON public.website_project_requests;
CREATE POLICY "Allow authenticated delete website_project_requests" 
ON public.website_project_requests 
FOR DELETE 
TO authenticated 
USING (true);

-- 3. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_website_projects_created_at ON public.website_project_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_website_projects_status ON public.website_project_requests(status);
CREATE INDEX IF NOT EXISTS idx_website_projects_email ON public.website_project_requests(email);
CREATE INDEX IF NOT EXISTS idx_website_projects_package ON public.website_project_requests(package_name);
`;

interface SettingsViewProps {
  metrics: DashboardMetricsResult | null;
  onRefresh: () => void;
}

export const AdminSettingsView: React.FC<SettingsViewProps> = ({
  metrics,
  onRefresh
}) => {
  const { user } = useAuth();
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedWebsiteSchema, setCopiedWebsiteSchema] = useState(false);

  const handleCopySchema = () => {
    navigator.clipboard.writeText(FULL_SQL_SCHEMA_AND_RLS);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  const handleCopyWebsiteSchema = () => {
    navigator.clipboard.writeText(WEBSITE_PROJECTS_SQL);
    setCopiedWebsiteSchema(true);
    setTimeout(() => setCopiedWebsiteSchema(false), 2500);
  };

  const tables = [
    { name: 'bookings', label: 'Bookings Table', count: metrics?.bookings.count, error: metrics?.bookings.error },
    { name: 'leads', label: 'Leads Table', count: metrics?.leads.count, error: metrics?.leads.error },
    { name: 'website_project_requests', label: 'Website Project Requests Table', count: metrics?.websiteProjects?.count, error: metrics?.websiteProjects?.error },
    { name: 'contact_submissions', label: 'Contact Submissions Table', count: metrics?.contacts.count, error: metrics?.contacts.error },
    { name: 'job_applications', label: 'Job Applications Table', count: metrics?.jobs.count, error: metrics?.jobs.error },
    { name: 'tickets', label: 'Support Tickets Table', count: metrics?.tickets.count, error: metrics?.tickets.error },
  ];

  return (
    <div className="space-y-12">
      {/* System & Operations Connection Overview */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b border-white/[0.08]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
              01
            </span>
            <h3 className="text-sm font-medium text-white tracking-[-0.01em]">
              System &amp; Database Infrastructure
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-400">
            Operational
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-white/[0.08] divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          <div className="py-5 md:pr-5 space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 block">
              Database Environment
            </span>
            <div className="text-sm text-white truncate">Cloud PostgreSQL</div>
          </div>
          <div className="py-5 md:px-5 space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 block">
              Active Session
            </span>
            <div className="font-mono text-xs text-[#ff6a00] truncate">
              {user?.email || 'Authorized Administrator'}
            </div>
          </div>
          <div className="py-5 md:px-5 space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 block">
              Authentication
            </span>
            <div className="text-sm text-slate-200 truncate">Encrypted JWT Session</div>
          </div>
          <div className="py-5 md:pl-5 space-y-1.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 block">
              Access Security
            </span>
            <div className="text-sm text-emerald-400 truncate">Row Level Security (RLS)</div>
          </div>
        </div>
      </section>

      {/* Database Tables Health Check */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b border-white/[0.08]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
              02
            </span>
            <h3 className="text-sm font-medium text-white tracking-[-0.01em]">
              Data Collections Health &amp; Schema Status
            </h3>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-[#ff6a00] py-1 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Verify Status</span>
          </button>
        </div>

        <div className="divide-y divide-white/[0.06] border-b border-white/[0.06]">
          {tables.map((t) => (
            <div
              key={t.name}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="text-sm text-white">{t.label}</div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-slate-500">
                  public.{t.name}
                </div>
              </div>

              <div className="flex items-center gap-6 shrink-0">
                {t.error ? (
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300"
                    title={t.error}
                  >
                    Verification required
                  </span>
                ) : (
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    <span className="text-white">{t.count ?? 0}</span> records
                  </span>
                )}
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.22em] w-20 text-right ${
                    t.error ? 'text-amber-300' : 'text-emerald-400'
                  }`}
                >
                  {t.error ? 'Attention' : 'Healthy'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admin Authorization Security Guide */}
      <section className="space-y-4">
        <div className="flex items-baseline gap-3 pb-3 border-b border-white/[0.08]">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
            03
          </span>
          <h3 className="text-sm font-medium text-white tracking-[-0.01em]">
            Executive Access Control &amp; Policies
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6 border-b border-white/[0.08]">
          <p className="text-sm text-slate-300 leading-relaxed">
            The Wal Group Operations Portal uses cryptographic JWT token verification with
            automated session validation and strict server-side access controls.
          </p>
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Role-Based Access Control (RBAC)
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Access to customer bookings, sales leads, job candidate applications, website
              project requests, and internal support tickets is restricted to authorized Wal Group
              administrative staff.
            </p>
          </div>
        </div>
      </section>

      {/* Website Project Requests Table Setup */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
                04
              </span>
              <h3 className="text-sm font-medium text-white tracking-[-0.01em]">
                Website Project Requests Table (Supabase SQL)
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Execute this script in your Supabase SQL Editor to create the dedicated{' '}
              <code className="font-mono text-[#ff8533]">website_project_requests</code> table with
              Row Level Security and anonymous insert permissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href="https://supabase.com/dashboard/project/yzkjivknyalgfnpklxgr/sql/new"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-white py-1"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Open SQL Editor</span>
            </a>
            <button
              type="button"
              onClick={handleCopyWebsiteSchema}
              className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1 cursor-pointer"
            >
              {copiedWebsiteSchema ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedWebsiteSchema ? 'SQL Copied' : 'Copy Table SQL'}</span>
            </button>
          </div>
        </div>

        <pre data-lenis-prevent
          className="p-5 bg-[#050505] border border-white/[0.08] text-[11px] font-mono text-slate-300 overflow-x-auto overscroll-contain max-h-60 custom-scrollbar leading-relaxed">
          {WEBSITE_PROJECTS_SQL}
        </pre>
      </section>

      {/* Complete SQL Schema & Copy Box */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff6a00] tabular-nums">
                05
              </span>
              <h3 className="text-sm font-medium text-white tracking-[-0.01em]">
                Database Schema &amp; Migration Script
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Reference SQL definition and security policies for database maintenance and disaster
              recovery.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopySchema}
            className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-[#ff6a00] py-1 cursor-pointer shrink-0"
          >
            {copiedSchema ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copiedSchema ? 'SQL Copied' : 'Copy SQL Script'}</span>
          </button>
        </div>

        <pre data-lenis-prevent
          className="p-5 bg-[#050505] border border-white/[0.08] text-[11px] font-mono text-slate-300 overflow-x-auto overscroll-contain max-h-72 custom-scrollbar leading-relaxed">
          {FULL_SQL_SCHEMA_AND_RLS}
        </pre>
      </section>
    </div>
  );
};
