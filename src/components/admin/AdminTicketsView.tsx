import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Send, Mail, Phone, Building2 } from 'lucide-react';
import { updateTicketInSupabase, deleteTicketFromSupabase } from '../../lib/supabase';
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

export interface TicketRecord {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  company_name?: string;
  department: string;
  subject: string;
  priority: string;
  message: string;
  status: string;
  messages?: any[];
  created_at?: string;
}

interface TicketsViewProps {
  tickets: TicketRecord[];
  loading: boolean;
  onRefresh: () => void;
}

const TICKET_STATUSES = ['Open', 'In Progress', 'On Hold', 'Resolved', 'Closed'] as const;

export const AdminTicketsView: React.FC<TicketsViewProps> = ({
  tickets,
  loading,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedTicket, setSelectedTicket] = useState<TicketRecord | null>(null);
  const [replyText, setReplyText] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const filtered = tickets.filter((t) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (t.id || '').toLowerCase().includes(q) ||
      (t.full_name || '').toLowerCase().includes(q) ||
      (t.email || '').toLowerCase().includes(q) ||
      (t.subject || '').toLowerCase().includes(q) ||
      (t.department || '').toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || (t.status || 'Open') === statusFilter;
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      updateTicketInSupabase(id, { status: newStatus }),
      adminFetch(`/api/tickets/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);
    setActionLoading(false);
    onRefresh();
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status: newStatus });
    }
  };

  const handleSendReply = async () => {
    if (!selectedTicket || !replyText.trim()) return;
    setActionLoading(true);

    const now = new Date().toLocaleString();
    const existingMessages = Array.isArray(selectedTicket.messages)
      ? [...selectedTicket.messages]
      : [];

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'agent',
      senderName: 'Wal Group Administrator',
      text: replyText.trim(),
      timestamp: now,
    };

    existingMessages.push(newMsg);

    await Promise.allSettled([
      updateTicketInSupabase(selectedTicket.id, {
        messages: existingMessages,
        status: 'In Progress',
      }),
      adminFetch(`/api/tickets/${encodeURIComponent(selectedTicket.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: existingMessages, status: 'In Progress' }),
      }),
    ]);

    setActionLoading(false);
    setSelectedTicket({ ...selectedTicket, messages: existingMessages, status: 'In Progress' });
    setReplyText('');
    onRefresh();
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteTicketFromSupabase(id),
      adminFetch(`/api/tickets/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedTicket?.id === id) setSelectedTicket(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (tickets.length === 0) return;
    const headers = [
      'Ticket ID',
      'Client Name',
      'Email',
      'Company',
      'Department',
      'Subject',
      'Priority',
      'Status',
      'Date',
    ];
    const rows = tickets.map((t) => [
      t.id,
      `"${(t.full_name || '').replace(/"/g, '""')}"`,
      t.email,
      `"${(t.company_name || '').replace(/"/g, '""')}"`,
      `"${(t.department || '').replace(/"/g, '""')}"`,
      `"${(t.subject || '').replace(/"/g, '""')}"`,
      t.priority || 'Medium',
      t.status || 'Open',
      t.created_at || '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wal_group_tickets_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hasFilters = Boolean(searchTerm) || statusFilter !== 'All' || priorityFilter !== 'All';

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search tickets by ID, client, email, department, or subject..."
        resultCount={filtered.length}
        totalCount={tickets.length}
        onExportCsv={exportCSV}
        exportDisabled={tickets.length === 0}
        filters={
          <>
            <AdminFilterSelect
              label="Priority"
              value={priorityFilter}
              onChange={setPriorityFilter}
              options={[
                { value: 'All', label: 'All' },
                { value: 'High', label: 'High' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Low', label: 'Low' },
              ]}
            />
            <AdminFilterSelect
              label="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'All', label: 'All' },
                ...TICKET_STATUSES.map((s) => ({ value: s, label: s })),
              ]}
            />
          </>
        }
      />

      {loading && tickets.length === 0 ? (
        <AdminSkeletonRows rows={6} cols={6} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No support tickets found"
          description={
            hasFilters
              ? 'No tickets match your current search or filters.'
              : 'Support tickets submitted through the Support Center will appear here.'
          }
          actionLabel={hasFilters ? 'Clear filters' : undefined}
          onAction={
            hasFilters
              ? () => {
                  setSearchTerm('');
                  setStatusFilter('All');
                  setPriorityFilter('All');
                }
              : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <th className="py-3.5 pr-4 font-normal">Ticket &amp; Subject</th>
                <th className="py-3.5 px-4 font-normal">Client</th>
                <th className="py-3.5 px-4 font-normal">Department</th>
                <th className="py-3.5 px-4 font-normal">Priority</th>
                <th className="py-3.5 px-4 font-normal">Status</th>
                <th className="py-3.5 px-4 font-normal">Logged</th>
                <th className="py-3.5 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((item, idx) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2), ease: ADMIN_EASE }}
                  onClick={() => setSelectedTicket(item)}
                  className="group hover:bg-white/[0.025] transition-colors cursor-pointer"
                >
                  <td className="py-4 pr-4 min-w-[220px]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a00] tabular-nums">
                      {item.id}
                    </div>
                    <div className="text-sm font-normal text-white max-w-xs truncate mt-0.5">
                      {item.subject}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="text-sm text-slate-200">{item.full_name}</div>
                    <a
                      href={`mailto:${item.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-slate-500 hover:text-[#ff6a00] transition-colors"
                    >
                      {item.email}
                    </a>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-300">
                    {item.department || 'Support'}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusText status={item.priority || 'Medium'} />
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={item.status || 'Open'}
                      options={TICKET_STATUSES}
                      disabled={actionLoading}
                      ariaLabel={`Update status for ticket ${item.id}`}
                      onChange={(next) => handleUpdateStatus(item.id, next)}
                    />
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap font-mono text-[11px] text-slate-500 tabular-nums">
                    {item.created_at ? new Date(item.created_at).toLocaleDateString() : '—'}
                  </td>
                  <td
                    className="py-4 pl-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTicket(item)}
                        title="Open Thread"
                        aria-label={`Open ticket ${item.id}`}
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <InlineDeleteButton
                        onConfirm={() => handleDelete(item.id)}
                        disabled={actionLoading}
                        title="Delete Ticket"
                      />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Slide-over Thread Drawer */}
      <AdminDrawer
        isOpen={Boolean(selectedTicket)}
        onClose={() => setSelectedTicket(null)}
        eyebrow={selectedTicket ? `${selectedTicket.id} · ${selectedTicket.department || 'Support'}` : ''}
        title={selectedTicket?.subject || ''}
        subtitle={
          selectedTicket?.created_at
            ? `Logged ${new Date(selectedTicket.created_at).toLocaleString()}`
            : undefined
        }
        wide
        headerRight={
          selectedTicket && (
            <StatusSelect
              value={selectedTicket.status || 'Open'}
              options={TICKET_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedTicket.id, next)}
            />
          )
        }
        footer={
          selectedTicket && (
            <>
              <InlineDeleteButton
                onConfirm={() => handleDelete(selectedTicket.id)}
                disabled={actionLoading}
                label="Delete Ticket"
                title="Delete Ticket"
                size="full"
              />
              <button
                type="button"
                onClick={handleSendReply}
                disabled={!replyText.trim() || actionLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff6a00] hover:bg-[#ff7f24] text-black font-mono text-[10px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Ticket Reply</span>
              </button>
            </>
          )
        }
      >
        {selectedTicket && (
          <>
            <AdminMetaGrid columns={3}>
              <AdminMetaField label="Client">
                <div className="text-white">{selectedTicket.full_name}</div>
                <a
                  href={`mailto:${selectedTicket.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#ff6a00] transition-colors mt-0.5 break-all"
                >
                  <Mail className="w-3 h-3 shrink-0" />
                  <span>{selectedTicket.email}</span>
                </a>
              </AdminMetaField>
              <AdminMetaField label="Priority">
                <StatusText status={selectedTicket.priority || 'Medium'} />
              </AdminMetaField>
              <AdminMetaField label="Organization">
                {selectedTicket.company_name ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3 h-3 text-slate-500 shrink-0" />
                    <span>{selectedTicket.company_name}</span>
                  </span>
                ) : (
                  <span className="text-slate-500">—</span>
                )}
                {selectedTicket.phone && (
                  <a
                    href={`tel:${selectedTicket.phone}`}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#ff6a00] mt-1 transition-colors"
                  >
                    <Phone className="w-3 h-3 shrink-0" />
                    <span>{selectedTicket.phone}</span>
                  </a>
                )}
              </AdminMetaField>
            </AdminMetaGrid>

            <section className="space-y-4">
              <AdminSectionHeading
                index="01"
                title="Conversation Thread"
                right={
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 tabular-nums">
                    {1 + (Array.isArray(selectedTicket.messages) ? selectedTicket.messages.length : 0)}{' '}
                    messages
                  </span>
                }
              />

              <div className="divide-y divide-white/[0.06]">
                {/* Initial client message */}
                <div className="py-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                      {selectedTicket.full_name}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-slate-500 tabular-nums">
                      {selectedTicket.created_at
                        ? new Date(selectedTicket.created_at).toLocaleString()
                        : ''}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {selectedTicket.message}
                  </p>
                </div>

                {/* Thread replies */}
                {Array.isArray(selectedTicket.messages) &&
                  selectedTicket.messages.map((m: any, idx: number) => {
                    const isAgent = m.sender === 'agent';
                    return (
                      <div key={m.id || idx} className="py-4 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                              isAgent ? 'text-[#ff6a00]' : 'text-white'
                            }`}
                          >
                            {m.senderName ||
                              (isAgent ? 'Wal Group Agent' : selectedTicket.full_name)}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.12em] text-slate-500 tabular-nums">
                            {m.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {m.text}
                        </p>
                      </div>
                    );
                  })}
              </div>
            </section>

            <section className="space-y-3">
              <AdminSectionHeading index="02" title="Post Response" />
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a clear response to the client..."
                rows={4}
                className="w-full bg-white/[0.02] border border-white/[0.1] focus:border-[#ff6a00] px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-y"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Sending a reply automatically moves this ticket to In Progress.
              </p>
            </section>
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
