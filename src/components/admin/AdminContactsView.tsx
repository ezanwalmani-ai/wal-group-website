import React, { useState } from 'react';
import { Eye, Mail } from 'lucide-react';
import { updateContactInSupabase, deleteContactFromSupabase } from '../../lib/supabase';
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

export interface ContactRecord {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  subject: string;
  message: string;
  status?: string;
  notes?: string;
  created_at: string;
  target_email?: string;
}

interface ContactsViewProps {
  contacts: ContactRecord[];
  loading: boolean;
  onRefresh: () => void;
}

const CONTACT_STATUSES = ['New', 'In Progress', 'Resolved', 'Closed'] as const;

export const AdminContactsView: React.FC<ContactsViewProps> = ({
  contacts,
  loading,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedContact, setSelectedContact] = useState<ContactRecord | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const filtered = contacts.filter((c) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (c.full_name || '').toLowerCase().includes(q) ||
      (c.email || '').toLowerCase().includes(q) ||
      (c.company_name || '').toLowerCase().includes(q) ||
      (c.subject || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || (c.status || 'New') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      updateContactInSupabase(id, { status: newStatus }),
      adminFetch(`/api/contacts/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);
    setActionLoading(false);
    onRefresh();
    if (selectedContact && selectedContact.id === id) {
      setSelectedContact({ ...selectedContact, status: newStatus });
    }
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteContactFromSupabase(id),
      adminFetch(`/api/contacts/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedContact?.id === id) setSelectedContact(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (contacts.length === 0) return;
    const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Company', 'Subject', 'Message', 'Status', 'Date'];
    const rows = contacts.map((c) => [
      c.id || '',
      `"${(c.full_name || '').replace(/"/g, '""')}"`,
      c.email,
      c.phone || '',
      `"${(c.company_name || '').replace(/"/g, '""')}"`,
      `"${(c.subject || '').replace(/"/g, '""')}"`,
      `"${(c.message || '').replace(/"/g, '""')}"`,
      c.status || 'New',
      c.created_at,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `wal_group_contacts_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search by name, email, company, or subject..."
        resultCount={filtered.length}
        totalCount={contacts.length}
        onExportCsv={exportCSV}
        exportDisabled={contacts.length === 0}
        filters={
          <AdminFilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All' },
              ...CONTACT_STATUSES.map((s) => ({ value: s, label: s })),
            ]}
          />
        }
      />

      {loading ? (
        <AdminSkeletonRows rows={6} cols={5} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No contact submissions found"
          description={
            searchTerm || statusFilter !== 'All'
              ? 'Try clearing your search or switching the status filter.'
              : 'Inquiries submitted via the public Contact page will appear here.'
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
                <th className="py-3 pr-4 font-normal">Contact</th>
                <th className="py-3 px-4 font-normal">Company</th>
                <th className="py-3 px-4 font-normal">Subject</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Date</th>
                <th className="py-3 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id || item.email + item.created_at}
                  onClick={() => setSelectedContact(item)}
                  className="hover:bg-white/[0.025] transition-colors cursor-pointer group"
                >
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">{item.full_name}</div>
                    <a
                      href={`mailto:${item.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-slate-500 hover:text-[#ff6a00] transition-colors"
                    >
                      {item.email}
                    </a>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-slate-300">{item.company_name || '—'}</div>
                    {item.phone && (
                      <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {item.phone}
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-4 max-w-xs">
                    <div className="text-slate-200 truncate">{item.subject}</div>
                    <div className="text-xs text-slate-500 truncate">{item.message}</div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={item.status || 'New'}
                      options={CONTACT_STATUSES}
                      disabled={actionLoading}
                      onChange={(next) => item.id && handleUpdateStatus(item.id, next)}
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
                        onClick={() => setSelectedContact(item)}
                        title="Open message"
                        aria-label="Open message"
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {item.id && (
                        <InlineDeleteButton
                          onConfirm={() => handleDelete(item.id!)}
                          disabled={actionLoading}
                          title="Delete submission"
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdminDrawer
        isOpen={Boolean(selectedContact)}
        onClose={() => setSelectedContact(null)}
        eyebrow="Contact Inquiry"
        title={selectedContact?.subject || 'Message'}
        subtitle={
          selectedContact
            ? `${selectedContact.full_name}${selectedContact.company_name ? ` · ${selectedContact.company_name}` : ''}`
            : undefined
        }
        headerRight={
          selectedContact?.id ? (
            <StatusSelect
              value={selectedContact.status || 'New'}
              options={CONTACT_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedContact.id!, next)}
            />
          ) : undefined
        }
        footer={
          selectedContact ? (
            <>
              {selectedContact.id ? (
                <InlineDeleteButton
                  size="full"
                  label="Delete Inquiry"
                  disabled={actionLoading}
                  onConfirm={() => handleDelete(selectedContact.id!)}
                />
              ) : (
                <div />
              )}
              <a
                href={`mailto:${selectedContact.email}?subject=Re: ${encodeURIComponent(selectedContact.subject)}`}
                className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Reply via Email</span>
              </a>
            </>
          ) : undefined
        }
      >
        {selectedContact && (
          <>
            <AdminMetaGrid columns={2}>
              <AdminMetaField label="Email">
                <a
                  href={`mailto:${selectedContact.email}`}
                  className="font-mono text-xs text-[#ff6a00] hover:underline"
                >
                  {selectedContact.email}
                </a>
              </AdminMetaField>
              <AdminMetaField label="Phone">
                <span className="font-mono text-xs tabular-nums">
                  {selectedContact.phone || 'Not provided'}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Target Inbox">
                <span className="text-xs text-slate-400">
                  {selectedContact.target_email || 'thewalgroupinfo@gmail.com'}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Received">
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {selectedContact.created_at
                    ? new Date(selectedContact.created_at).toLocaleString()
                    : '—'}
                </span>
              </AdminMetaField>
            </AdminMetaGrid>

            <div className="space-y-4">
              <AdminSectionHeading index="01" title="Message" />
              <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {selectedContact.message}
              </p>
            </div>
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
