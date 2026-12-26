import React, { useState } from 'react';
import { Eye, Mail, FileText, Download, ExternalLink } from 'lucide-react';
import { updateJobAppInSupabase, deleteJobAppFromSupabase } from '../../lib/supabase';
import { adminFetch } from '../../lib/adminApi';
import { InlineDeleteButton } from './InlineDeleteButton';
import {
  AdminToolbar,
  AdminFilterSelect,
  AdminSkeletonRows,
  AdminEmptyState,
  AdminDrawer,
  AdminMetaGrid,
  AdminMetaField,
  AdminSectionHeading,
  StatusSelect,
} from './AdminPrimitives';

export interface JobAppRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  location?: string;
  linkedin_url?: string;
  position: string;
  experience_years?: number;
  current_company?: string;
  notice_period?: string;
  expected_salary?: string;
  resume_file_name?: string;
  resume_url?: string;
  cover_letter?: string;
  applied_at: string;
  status?: string;
  notes?: string;
}

interface JobsViewProps {
  jobs: JobAppRecord[];
  loading: boolean;
  onRefresh: () => void;
}

const JOB_STATUSES = ['New', 'Reviewed', 'Interviewing', 'Hired', 'Rejected'] as const;

export const AdminJobsView: React.FC<JobsViewProps> = ({ jobs, loading, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [positionFilter, setPositionFilter] = useState('All');
  const [selectedJob, setSelectedJob] = useState<JobAppRecord | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const positions = Array.from(new Set(jobs.map((j) => j.position).filter(Boolean)));

  const filtered = jobs.filter((j) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (j.full_name || '').toLowerCase().includes(q) ||
      (j.email || '').toLowerCase().includes(q) ||
      (j.position || '').toLowerCase().includes(q) ||
      (j.location || '').toLowerCase().includes(q) ||
      (j.current_company || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || (j.status || 'New') === statusFilter;
    const matchesPosition = positionFilter === 'All' || j.position === positionFilter;
    return matchesSearch && matchesStatus && matchesPosition;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      updateJobAppInSupabase(id, { status: newStatus }),
      adminFetch(`/api/careers/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);
    setActionLoading(false);
    onRefresh();
    if (selectedJob && selectedJob.id === id) {
      setSelectedJob({ ...selectedJob, status: newStatus });
    }
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteJobAppFromSupabase(id),
      adminFetch(`/api/careers/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedJob?.id === id) setSelectedJob(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (jobs.length === 0) return;
    const headers = [
      'ID',
      'Candidate Name',
      'Position',
      'Email',
      'Phone',
      'Location',
      'Experience',
      'Current Company',
      'Notice Period',
      'Expected Salary',
      'Resume URL',
      'Status',
      'Date Applied',
    ];
    const rows = jobs.map((j) => [
      j.id,
      `"${(j.full_name || '').replace(/"/g, '""')}"`,
      `"${(j.position || '').replace(/"/g, '""')}"`,
      j.email,
      j.phone || '',
      `"${(j.location || '').replace(/"/g, '""')}"`,
      j.experience_years ?? '',
      `"${(j.current_company || '').replace(/"/g, '""')}"`,
      `"${(j.notice_period || '').replace(/"/g, '""')}"`,
      `"${(j.expected_salary || '').replace(/"/g, '""')}"`,
      `"${(j.resume_url || j.resume_file_name || '').replace(/"/g, '""')}"`,
      j.status || 'New',
      j.applied_at,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute(
      'download',
      `wal_group_job_applications_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search candidates by name, role, email, or location..."
        resultCount={filtered.length}
        totalCount={jobs.length}
        onExportCsv={exportCSV}
        exportDisabled={jobs.length === 0}
        filters={
          <>
            {positions.length > 0 && (
              <AdminFilterSelect
                label="Role"
                value={positionFilter}
                onChange={setPositionFilter}
                options={[
                  { value: 'All', label: 'All' },
                  ...positions.map((p) => ({ value: p, label: p })),
                ]}
              />
            )}
            <AdminFilterSelect
              label="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'All', label: 'All' },
                ...JOB_STATUSES.map((s) => ({ value: s, label: s })),
              ]}
            />
          </>
        }
      />

      {loading ? (
        <AdminSkeletonRows rows={6} cols={6} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No candidate applications found"
          description={
            searchTerm || statusFilter !== 'All' || positionFilter !== 'All'
              ? 'Try clearing your search or adjusting the role/status filters.'
              : 'Applications submitted via the Careers page will appear here.'
          }
          actionLabel={
            searchTerm || statusFilter !== 'All' || positionFilter !== 'All'
              ? 'Clear Filters'
              : undefined
          }
          onAction={() => {
            setSearchTerm('');
            setStatusFilter('All');
            setPositionFilter('All');
          }}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <th className="py-3 pr-4 font-normal">Candidate</th>
                <th className="py-3 px-4 font-normal">Role</th>
                <th className="py-3 px-4 font-normal">Location</th>
                <th className="py-3 px-4 font-normal">Resume</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Applied</th>
                <th className="py-3 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedJob(item)}
                  className="hover:bg-white/[0.025] transition-colors cursor-pointer group"
                >
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">{item.full_name}</div>
                    <div className="text-xs text-slate-500">
                      <a
                        href={`mailto:${item.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#ff6a00] transition-colors"
                      >
                        {item.email}
                      </a>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-200">{item.position}</div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      {item.experience_years ? `${item.experience_years} yrs exp` : 'Entry / Mid'}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-300 text-xs">{item.location || 'Remote'}</div>
                    <div className="text-xs text-slate-500">
                      {item.current_company || 'Independent'}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {item.resume_url ? (
                      <a
                        href={item.resume_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a00] hover:text-white"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View</span>
                      </a>
                    ) : item.resume_file_name ? (
                      <span className="text-xs text-slate-400 truncate max-w-[140px] block">
                        {item.resume_file_name}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-600">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={item.status || 'New'}
                      options={JOB_STATUSES}
                      disabled={actionLoading}
                      onChange={(next) => handleUpdateStatus(item.id, next)}
                    />
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                    {item.applied_at ? new Date(item.applied_at).toLocaleDateString() : '—'}
                  </td>
                  <td
                    className="py-4 pl-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedJob(item)}
                        title="Open profile"
                        aria-label="Open profile"
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <InlineDeleteButton
                        onConfirm={() => handleDelete(item.id)}
                        disabled={actionLoading}
                        title="Delete application"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdminDrawer
        isOpen={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        eyebrow={selectedJob?.position || 'Candidate Profile'}
        title={selectedJob?.full_name || 'Candidate'}
        subtitle={
          selectedJob
            ? `${selectedJob.location || 'Remote'} · ${selectedJob.current_company || 'Independent'}`
            : undefined
        }
        headerRight={
          selectedJob ? (
            <StatusSelect
              value={selectedJob.status || 'New'}
              options={JOB_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedJob.id, next)}
            />
          ) : undefined
        }
        footer={
          selectedJob ? (
            <>
              <InlineDeleteButton
                size="full"
                label="Delete Application"
                disabled={actionLoading}
                onConfirm={() => handleDelete(selectedJob.id)}
              />
              <a
                href={`mailto:${selectedJob.email}?subject=WAL GROUPS Application: ${encodeURIComponent(selectedJob.position)}`}
                className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Candidate</span>
              </a>
            </>
          ) : undefined
        }
      >
        {selectedJob && (
          <>
            <AdminMetaGrid columns={2}>
              <AdminMetaField label="Email">
                <a
                  href={`mailto:${selectedJob.email}`}
                  className="font-mono text-xs text-[#ff6a00] hover:underline"
                >
                  {selectedJob.email}
                </a>
              </AdminMetaField>
              <AdminMetaField label="Phone">
                <span className="font-mono text-xs tabular-nums">{selectedJob.phone}</span>
              </AdminMetaField>
              <AdminMetaField label="Experience">
                <span className="tabular-nums">
                  {selectedJob.experience_years ? `${selectedJob.experience_years} Years` : '—'}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Notice Period">
                <span>{selectedJob.notice_period || 'Immediate'}</span>
              </AdminMetaField>
              <AdminMetaField label="Expected Compensation">
                <span>{selectedJob.expected_salary || 'Negotiable'}</span>
              </AdminMetaField>
              <AdminMetaField label="LinkedIn">
                {selectedJob.linkedin_url ? (
                  <a
                    href={selectedJob.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#ff6a00] hover:underline"
                  >
                    <span>Open Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-slate-500">Not provided</span>
                )}
              </AdminMetaField>
            </AdminMetaGrid>

            {selectedJob.resume_url && (
              <div className="pb-6 border-b border-white/[0.08] flex items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    Resume File
                  </div>
                  <div className="text-xs text-slate-200 truncate">
                    {selectedJob.resume_file_name || 'Attached Resume'}
                  </div>
                </div>
                <a
                  href={selectedJob.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white shrink-0 py-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            )}

            {selectedJob.cover_letter && (
              <div className="space-y-4">
                <AdminSectionHeading index="01" title="Cover Letter" />
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedJob.cover_letter}
                </p>
              </div>
            )}
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
