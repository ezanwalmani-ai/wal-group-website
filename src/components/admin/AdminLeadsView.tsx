import React, { useState } from 'react';
import { Eye, Mail } from 'lucide-react';
import { updateLeadInSupabase, deleteLeadFromSupabase } from '../../lib/supabase';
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

export interface LeadRecord {
  id: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  title?: string;
  service?: string;
  source?: string;
  status?: string;
  notes?: string;
  created_at?: string;
  score?: 'Hot' | 'Warm' | 'Cold';
}

interface LeadsViewProps {
  leads: LeadRecord[];
  loading: boolean;
  onRefresh: () => void;
}

const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Closed'] as const;

export const AdminLeadsView: React.FC<LeadsViewProps> = ({ leads, loading, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const filtered = leads.filter((l) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (l.name || '').toLowerCase().includes(q) ||
      (l.email || '').toLowerCase().includes(q) ||
      (l.company || '').toLowerCase().includes(q) ||
      (l.service || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || (l.status || 'New') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      updateLeadInSupabase(id, { status: newStatus }),
      adminFetch(`/api/leads/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);
    setActionLoading(false);
    onRefresh();
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteLeadFromSupabase(id),
      adminFetch(`/api/leads/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedLead?.id === id) setSelectedLead(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (leads.length === 0) return;
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Title', 'Service', 'Source', 'Status', 'Date'];
    const rows = leads.map((l) => [
      l.id,
      `"${(l.name || '').replace(/"/g, '""')}"`,
      l.email || '',
      l.phone || '',
      `"${(l.company || '').replace(/"/g, '""')}"`,
      `"${(l.title || '').replace(/"/g, '""')}"`,
      `"${(l.service || '').replace(/"/g, '""')}"`,
      l.source || 'Website Form',
      l.status || 'New',
      l.created_at || '',
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `wal_group_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search leads by name, company, email, or service..."
        resultCount={filtered.length}
        totalCount={leads.length}
        onExportCsv={exportCSV}
        exportDisabled={leads.length === 0}
        filters={
          <AdminFilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All' },
              ...LEAD_STATUSES.map((s) => ({ value: s, label: s })),
            ]}
          />
        }
      />

      {loading ? (
        <AdminSkeletonRows rows={6} cols={6} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No leads found"
          description={
            searchTerm || statusFilter !== 'All'
              ? 'Try clearing your search or switching the status filter.'
              : 'Qualified leads captured through website forms will appear here.'
          }
          actionLabel={searchTerm || statusFilter !== 'All' ? 'Clear Filters' : undefined}
          onAction={() => {
            setSearchTerm('');
            setStatusFilter('All');
          }}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <th className="py-3 pr-4 font-normal">Lead</th>
                <th className="py-3 px-4 font-normal">Company</th>
                <th className="py-3 px-4 font-normal">Service</th>
                <th className="py-3 px-4 font-normal">Source</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Captured</th>
                <th className="py-3 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedLead(item)}
                  className="hover:bg-white/[0.025] transition-colors cursor-pointer group"
                >
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">{item.name || 'Unnamed Visitor'}</div>
                    <div className="text-xs text-slate-500">
                      <a
                        href={item.email ? `mailto:${item.email}` : undefined}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#ff6a00] transition-colors"
                      >
                        {item.email || 'No email'}
                      </a>
                      {item.phone && <span className="font-mono"> · {item.phone}</span>}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-300">{item.company || '—'}</div>
                    <div className="text-xs text-slate-500">{item.title || 'Client'}</div>
                  </td>
                  <td className="py-4 px-4 text-slate-300 text-xs max-w-[200px] truncate">
                    {item.service || 'General Inbound'}
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-500 whitespace-nowrap">
                    {item.source || 'Website'}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={item.status || 'New'}
                      options={LEAD_STATUSES}
                      disabled={actionLoading}
                      onChange={(next) => handleUpdateStatus(item.id, next)}
                    />
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                    {item.created_at ? new Date(item.created_at).toLocaleDateString() : '—'}
                  </td>
                  <td
                    className="py-4 pl-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedLead(item)}
                        title="Open lead"
                        aria-label="Open lead"
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <InlineDeleteButton
                        onConfirm={() => handleDelete(item.id)}
                        disabled={actionLoading}
                        title="Delete lead"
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
        isOpen={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        eyebrow="Inbound Lead"
        title={selectedLead?.name || 'Lead Details'}
        subtitle={
          selectedLead
            ? `${selectedLead.company || 'Direct Contact'} · ${selectedLead.title || 'Client'}`
            : undefined
        }
        headerRight={
          selectedLead ? (
            <StatusSelect
              value={selectedLead.status || 'New'}
              options={LEAD_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedLead.id, next)}
            />
          ) : undefined
        }
        footer={
          selectedLead ? (
            <>
              <InlineDeleteButton
                size="full"
                label="Delete Lead"
                disabled={actionLoading}
                onConfirm={() => handleDelete(selectedLead.id)}
              />
              {selectedLead.email ? (
                <a
                  href={`mailto:${selectedLead.email}?subject=WAL GROUPS Follow-Up`}
                  className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Follow-Up</span>
                </a>
              ) : (
                <div />
              )}
            </>
          ) : undefined
        }
      >
        {selectedLead && (
          <>
            <AdminMetaGrid columns={2}>
              <AdminMetaField label="Email">
                {selectedLead.email ? (
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="font-mono text-xs text-[#ff6a00] hover:underline"
                  >
                    {selectedLead.email}
                  </a>
                ) : (
                  <span className="text-slate-500">Not provided</span>
                )}
              </AdminMetaField>
              <AdminMetaField label="Phone">
                <span className="font-mono text-xs tabular-nums">
                  {selectedLead.phone || 'Not provided'}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Service">
                <span>{selectedLead.service || 'General Consultation'}</span>
              </AdminMetaField>
              <AdminMetaField label="Source">
                <span>{selectedLead.source || 'Website'}</span>
              </AdminMetaField>
            </AdminMetaGrid>

            {selectedLead.notes && (
              <div className="space-y-4">
                <AdminSectionHeading index="01" title="Notes & Context" />
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedLead.notes}
                </p>
              </div>
            )}
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
