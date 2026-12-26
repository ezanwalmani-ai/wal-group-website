import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Eye,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  X,
  Mail,
  MessageSquare,
} from 'lucide-react';
import {
  WebsiteProjectRequestRecord,
  updateWebsiteProjectRequestStatusInSupabase,
  deleteWebsiteProjectRequestFromSupabase,
} from '../../lib/supabase';
import { adminFetch } from '../../lib/adminApi';
import { InlineDeleteButton } from './InlineDeleteButton';
import {
  ADMIN_EASE,
  AdminDrawer,
  AdminEmptyState,
  AdminFilterSelect,
  AdminMetaField,
  AdminMetaGrid,
  AdminSectionHeading,
  AdminSkeletonRows,
  AdminToolbar,
  StatusSelect,
  StatusText,
} from './AdminPrimitives';

interface WebsiteProjectsViewProps {
  requests: WebsiteProjectRequestRecord[];
  loading: boolean;
  onRefresh: () => void;
}

export const ADMIN_PROJECT_STATUSES = [
  'New',
  'Reviewing',
  'Contacted',
  'Proposal Sent',
  'In Progress',
  'Completed',
  'Closed',
] as const;

export const AdminWebsiteProjectsView: React.FC<WebsiteProjectsViewProps> = ({
  requests,
  loading,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState<WebsiteProjectRequestRecord | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [statusSuccessMsg, setStatusSuccessMsg] = useState<string | null>(null);
  const [statusErrorMsg, setStatusErrorMsg] = useState<string | null>(null);

  const filtered = requests.filter((r) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (r.full_name || '').toLowerCase().includes(q) ||
      (r.business_name || '').toLowerCase().includes(q) ||
      (r.email || '').toLowerCase().includes(q) ||
      (r.phone || '').toLowerCase().includes(q) ||
      (r.package_name || '').toLowerCase().includes(q) ||
      (r.industry || '').toLowerCase().includes(q) ||
      (r.id || '').toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || (r.status || 'New') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    setStatusSuccessMsg(null);
    setStatusErrorMsg(null);

    const [supaOutcome, apiOutcome] = await Promise.allSettled([
      updateWebsiteProjectRequestStatusInSupabase(id, newStatus),
      adminFetch(`/api/website-project-requests/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);

    setActionLoading(false);

    const supaOk = supaOutcome.status === 'fulfilled' && supaOutcome.value.success;
    const apiOk = apiOutcome.status === 'fulfilled' && apiOutcome.value.ok;

    if (supaOk || apiOk) {
      setStatusSuccessMsg(`Status updated to "${newStatus}"`);
      setTimeout(() => setStatusSuccessMsg(null), 3500);
      onRefresh();
      if (selectedRequest && selectedRequest.id === id) {
        setSelectedRequest({ ...selectedRequest, status: newStatus });
      }
    } else {
      const errMsg = supaOutcome.status === 'fulfilled' ? supaOutcome.value.error : 'Server error';
      setStatusErrorMsg(`Could not update status: ${errMsg || 'Server error'}`);
    }
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteWebsiteProjectRequestFromSupabase(id),
      adminFetch(`/api/website-project-requests/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedRequest?.id === id) setSelectedRequest(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (requests.length === 0) return;
    const headers = [
      'Request ID',
      'Date',
      'Customer Name',
      'Business Name',
      'Package',
      'Price',
      'Industry',
      'Email',
      'Phone',
      'Country',
      'City/State',
      'Status',
      'Timeline',
      'Existing Website',
      'Current Website URL',
      'Logo',
      'Content',
      'Design Style',
      'Goals',
      'Pages',
      'Inspiration',
      'Specific Requirements',
    ];

    const rows = requests.map((r) => [
      r.id,
      r.created_at || '',
      `"${(r.full_name || '').replace(/"/g, '""')}"`,
      `"${(r.business_name || '').replace(/"/g, '""')}"`,
      `"${(r.package_name || '').replace(/"/g, '""')}"`,
      `"${(r.package_price || '').replace(/"/g, '""')}"`,
      `"${(r.industry || '').replace(/"/g, '""')}"`,
      r.email || '',
      r.phone || '',
      `"${(r.country || '').replace(/"/g, '""')}"`,
      `"${(r.city_state || '').replace(/"/g, '""')}"`,
      r.status || 'New',
      `"${(r.project_timeline || '').replace(/"/g, '""')}"`,
      r.has_existing_website ? 'Yes' : 'No',
      `"${(r.current_website_url || '').replace(/"/g, '""')}"`,
      r.has_logo || '',
      r.has_content || '',
      `"${(r.design_style || '').replace(/"/g, '""')}"`,
      `"${(Array.isArray(r.website_goals) ? r.website_goals.join(', ') : '').replace(/"/g, '""')}"`,
      `"${(Array.isArray(r.required_pages) ? r.required_pages.join(', ') : '').replace(/"/g, '""')}"`,
      `"${(r.inspiration_url || '').replace(/"/g, '""')}"`,
      `"${(r.additional_requirements || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `wal_groups_website_projects_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hasFilters = Boolean(searchTerm) || statusFilter !== 'All';

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search customer, business, package, industry, or email..."
        resultCount={filtered.length}
        totalCount={requests.length}
        onExportCsv={exportCSV}
        exportDisabled={requests.length === 0}
        filters={
          <AdminFilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All' },
              ...ADMIN_PROJECT_STATUSES.map((s) => ({ value: s, label: s })),
            ]}
          />
        }
      />

      {loading && requests.length === 0 ? (
        <AdminSkeletonRows rows={6} cols={6} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No website project requests found"
          description={
            hasFilters
              ? 'No requests match your current search or status filter.'
              : 'Submissions from the Website Project Form will appear here.'
          }
          actionLabel={hasFilters ? 'Clear filters' : undefined}
          onAction={
            hasFilters
              ? () => {
                  setSearchTerm('');
                  setStatusFilter('All');
                }
              : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <th className="py-3.5 pr-4 font-normal">Business &amp; Client</th>
                <th className="py-3.5 px-4 font-normal">Package</th>
                <th className="py-3.5 px-4 font-normal">Industry</th>
                <th className="py-3.5 px-4 font-normal">Contact</th>
                <th className="py-3.5 px-4 font-normal">Timeline</th>
                <th className="py-3.5 px-4 font-normal">Status</th>
                <th className="py-3.5 px-4 font-normal">Date</th>
                <th className="py-3.5 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((r, idx) => (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2), ease: ADMIN_EASE }}
                  onClick={() => {
                    setStatusSuccessMsg(null);
                    setStatusErrorMsg(null);
                    setSelectedRequest(r);
                  }}
                  className="group hover:bg-white/[0.025] transition-colors cursor-pointer"
                >
                  <td className="py-4 pr-4 whitespace-nowrap">
                    <div className="text-sm text-white font-normal">{r.business_name}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400">{r.full_name}</span>
                      <span className="font-mono text-[10px] text-slate-600 tabular-nums">
                        {String(r.id).substring(0, 10)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="text-xs text-slate-200">{r.package_name}</div>
                    <div className="font-mono text-[10px] text-[#ff6a00] tabular-nums mt-0.5">
                      {r.package_price}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-300">
                    {r.industry}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <a
                      href={`mailto:${r.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-slate-300 hover:text-[#ff6a00] transition-colors block"
                    >
                      {r.email}
                    </a>
                    <a
                      href={`tel:${r.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-[10px] text-slate-500 hover:text-white transition-colors tabular-nums"
                    >
                      {r.phone}
                    </a>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-400">
                    {r.project_timeline || 'Flexible'}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={r.status || 'New'}
                      options={ADMIN_PROJECT_STATUSES}
                      disabled={actionLoading}
                      ariaLabel={`Update status for ${r.business_name}`}
                      onChange={(next) => handleUpdateStatus(r.id, next)}
                    />
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap font-mono text-[11px] text-slate-500 tabular-nums">
                    {r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'}
                  </td>
                  <td
                    className="py-4 pl-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setStatusSuccessMsg(null);
                          setStatusErrorMsg(null);
                          setSelectedRequest(r);
                        }}
                        title="View Full Submission"
                        aria-label={`View submission for ${r.business_name}`}
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <InlineDeleteButton
                        onConfirm={() => handleDelete(r.id)}
                        disabled={actionLoading}
                        title="Delete Request"
                      />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Slide-over Detail Drawer */}
      <AdminDrawer
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        eyebrow={
          selectedRequest ? `Website Project · ${String(selectedRequest.id).substring(0, 14)}` : ''
        }
        title={selectedRequest?.business_name || ''}
        subtitle={
          selectedRequest
            ? `Submitted by ${selectedRequest.full_name}${
                selectedRequest.created_at
                  ? ` on ${new Date(selectedRequest.created_at).toLocaleString()}`
                  : ''
              }`
            : undefined
        }
        wide
        headerRight={
          selectedRequest && (
            <StatusSelect
              value={selectedRequest.status || 'New'}
              options={ADMIN_PROJECT_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedRequest.id, next)}
            />
          )
        }
        footer={
          selectedRequest && (
            <>
              <InlineDeleteButton
                onConfirm={() => handleDelete(selectedRequest.id)}
                disabled={actionLoading}
                label="Delete Request"
                title="Delete Request"
                size="full"
              />
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${selectedRequest.email}?subject=${encodeURIComponent(
                    `WAL GROUPS: Your ${selectedRequest.package_name} Project (${selectedRequest.id})`
                  )}&body=${encodeURIComponent(
                    `Hi ${selectedRequest.full_name},\n\nThank you for reaching out to WAL GROUPS regarding your ${selectedRequest.package_name}.\n\n`
                  )}`}
                  className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-200 hover:text-[#ff6a00] py-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Client</span>
                </a>
                <a
                  href={`https://wa.me/${selectedRequest.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Hello ${selectedRequest.full_name}, this is the WAL GROUPS Web Engineering team regarding your ${selectedRequest.package_name} enquiry (${selectedRequest.id}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#ff6a00] hover:bg-[#ff7f24] text-black font-mono text-[10px] font-medium uppercase tracking-[0.22em] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </>
          )
        }
      >
        {selectedRequest && (
          <>
            {(statusSuccessMsg || statusErrorMsg) && (
              <div className="pb-4 border-b border-white/[0.08] flex items-center justify-between gap-3 text-xs">
                {statusSuccessMsg ? (
                  <span className="inline-flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{statusSuccessMsg}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{statusErrorMsg}</span>
                  </span>
                )}
                {statusErrorMsg && (
                  <button
                    type="button"
                    onClick={() => setStatusErrorMsg(null)}
                    aria-label="Dismiss error"
                    className="text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Package Overview */}
            <AdminMetaGrid columns={3}>
              <AdminMetaField label="Package">
                <span className="text-[#ff6a00] font-medium">{selectedRequest.package_name}</span>
              </AdminMetaField>
              <AdminMetaField label="Budget / Price">
                <span className="font-mono text-white tabular-nums">
                  {selectedRequest.package_price}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Target Timeline">
                {selectedRequest.project_timeline || 'Flexible'}
              </AdminMetaField>
            </AdminMetaGrid>

            {/* Profile */}
            <section className="space-y-4">
              <AdminSectionHeading
                index="01"
                title="Customer & Business Profile"
                right={<StatusText status={selectedRequest.status || 'New'} />}
              />
              <AdminMetaGrid columns={2}>
                <AdminMetaField label="Contact Person">{selectedRequest.full_name}</AdminMetaField>
                <AdminMetaField label="Industry">{selectedRequest.industry}</AdminMetaField>
                <AdminMetaField label="Email">
                  <a
                    href={`mailto:${selectedRequest.email}`}
                    className="text-white hover:text-[#ff6a00] transition-colors break-all"
                  >
                    {selectedRequest.email}
                  </a>
                </AdminMetaField>
                <AdminMetaField label="Phone / WhatsApp">
                  <a
                    href={`tel:${selectedRequest.phone}`}
                    className="text-white hover:text-[#ff6a00] transition-colors font-mono text-xs tabular-nums"
                  >
                    {selectedRequest.phone}
                  </a>
                </AdminMetaField>
                <AdminMetaField label="Region">
                  {selectedRequest.city_state ? `${selectedRequest.city_state}, ` : ''}
                  {selectedRequest.country}
                </AdminMetaField>
                <AdminMetaField label="Request Reference">
                  <span className="font-mono text-xs text-slate-400 break-all">
                    {selectedRequest.id}
                  </span>
                </AdminMetaField>
              </AdminMetaGrid>

              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  About The Business
                </div>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {selectedRequest.business_description}
                </p>
              </div>
            </section>

            {/* Scope & Goals */}
            <section className="space-y-4">
              <AdminSectionHeading index="02" title="Website Goals & Required Pages" />
              <div className="space-y-4 pb-6 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    Primary Goals
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {Array.isArray(selectedRequest.website_goals) &&
                    selectedRequest.website_goals.length > 0
                      ? selectedRequest.website_goals.join('  ·  ')
                      : 'None specified'}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    Requested Pages
                  </div>
                  <p className="text-sm text-[#ff8533] leading-relaxed">
                    {Array.isArray(selectedRequest.required_pages) &&
                    selectedRequest.required_pages.length > 0
                      ? selectedRequest.required_pages.join('  ·  ')
                      : 'Standard package pages'}
                  </p>
                </div>
              </div>
            </section>

            {/* Existing Assets */}
            <section className="space-y-4">
              <AdminSectionHeading index="03" title="Existing Website & Brand Assets" />
              <AdminMetaGrid columns={3}>
                <AdminMetaField label="Existing Website">
                  <div>{selectedRequest.has_existing_website ? 'Yes' : 'No'}</div>
                  {selectedRequest.current_website_url && (
                    <a
                      href={
                        selectedRequest.current_website_url.startsWith('http')
                          ? selectedRequest.current_website_url
                          : `https://${selectedRequest.current_website_url}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#ff6a00] hover:text-white transition-colors mt-1 break-all"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span>{selectedRequest.current_website_url}</span>
                    </a>
                  )}
                </AdminMetaField>
                <AdminMetaField label="Business Logo">
                  {selectedRequest.has_logo || 'No'}
                </AdminMetaField>
                <AdminMetaField label="Content & Photos">
                  {selectedRequest.has_content || 'No'}
                </AdminMetaField>
              </AdminMetaGrid>
            </section>

            {/* Design Direction */}
            <section className="space-y-4">
              <AdminSectionHeading index="04" title="Design Direction" />
              <div className="space-y-4">
                <AdminMetaField label="Preferred Style">
                  {selectedRequest.design_style || 'Clean & Professional'}
                </AdminMetaField>

                {selectedRequest.inspiration_url && (
                  <AdminMetaField label="Website Inspiration">
                    <span className="break-all">{selectedRequest.inspiration_url}</span>
                  </AdminMetaField>
                )}

                {selectedRequest.additional_requirements && (
                  <AdminMetaField label="Additional Requirements">
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {selectedRequest.additional_requirements}
                    </p>
                  </AdminMetaField>
                )}
              </div>
            </section>
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
