import React, { useState } from 'react';
import { Eye, Mail, Video } from 'lucide-react';
import { updateBookingInSupabase, deleteBookingFromSupabase } from '../../lib/supabase';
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

export interface BookingRecord {
  id: string;
  company_name: string;
  industry?: string;
  country?: string;
  website?: string;
  company_size?: string;
  full_name: string;
  email: string;
  phone: string;
  job_title?: string;
  linkedin?: string;
  selected_services?: any;
  preferred_date: string;
  preferred_time: string;
  timezone?: string;
  meeting_type?: string;
  project_description?: string;
  current_challenges?: string;
  expected_team_size?: string;
  budget?: string;
  timeline?: string;
  status?: string;
  meet_link?: string;
  google_calendar_url?: string;
  notes?: string;
  created_at?: string;
}

interface BookingsViewProps {
  bookings: BookingRecord[];
  loading: boolean;
  onRefresh: () => void;
}

const BOOKING_STATUSES = ['New', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as const;

export const AdminBookingsView: React.FC<BookingsViewProps> = ({
  bookings,
  loading,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const filtered = bookings.filter((b) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      (b.company_name || '').toLowerCase().includes(q) ||
      (b.full_name || '').toLowerCase().includes(q) ||
      (b.email || '').toLowerCase().includes(q) ||
      (b.preferred_date || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || (b.status || 'New') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      updateBookingInSupabase(id, { status: newStatus }),
      adminFetch(`/api/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }),
    ]);
    setActionLoading(false);
    onRefresh();
    if (selectedBooking && selectedBooking.id === id) {
      setSelectedBooking({ ...selectedBooking, status: newStatus });
    }
  };

  const handleDelete = async (id: string) => {
    setActionLoading(true);
    await Promise.allSettled([
      deleteBookingFromSupabase(id),
      adminFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    ]);
    setActionLoading(false);
    if (selectedBooking?.id === id) setSelectedBooking(null);
    onRefresh();
  };

  const exportCSV = () => {
    if (bookings.length === 0) return;
    const headers = ['Booking ID', 'Company', 'Contact Name', 'Email', 'Phone', 'Date', 'Time', 'Meeting Link', 'Status', 'Created At'];
    const rows = bookings.map((b) => [
      b.id,
      `"${(b.company_name || '').replace(/"/g, '""')}"`,
      `"${(b.full_name || '').replace(/"/g, '""')}"`,
      b.email,
      b.phone,
      b.preferred_date,
      b.preferred_time,
      b.meet_link || '',
      b.status || 'New',
      b.created_at || '',
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `wal_group_bookings_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <AdminToolbar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search bookings by company, contact, email, or date..."
        resultCount={filtered.length}
        totalCount={bookings.length}
        onExportCsv={exportCSV}
        exportDisabled={bookings.length === 0}
        filters={
          <AdminFilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'All', label: 'All' },
              ...BOOKING_STATUSES.map((s) => ({ value: s, label: s })),
            ]}
          />
        }
      />

      {loading ? (
        <AdminSkeletonRows rows={6} cols={6} />
      ) : filtered.length === 0 ? (
        <AdminEmptyState
          title="No scheduled meetings found"
          description={
            searchTerm || statusFilter !== 'All'
              ? 'Try clearing your search or switching the status filter.'
              : 'Consultations booked through Schedule a Meeting will appear here.'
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
                <th className="py-3 pr-4 font-normal">Company</th>
                <th className="py-3 px-4 font-normal">Contact</th>
                <th className="py-3 px-4 font-normal">Schedule</th>
                <th className="py-3 px-4 font-normal">Meeting Room</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Booked</th>
                <th className="py-3 pl-4 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedBooking(item)}
                  className="hover:bg-white/[0.025] transition-colors cursor-pointer group"
                >
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">{item.company_name}</div>
                    <div className="text-xs text-slate-500">
                      {item.full_name} · {item.job_title || 'Executive'}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <a
                      href={`mailto:${item.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-slate-300 hover:text-[#ff6a00] transition-colors block"
                    >
                      {item.email}
                    </a>
                    <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {item.phone}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-mono text-xs text-white tabular-nums">
                      {item.preferred_date}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {item.preferred_time} · {item.timezone || 'EST'}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {item.meet_link ? (
                      <a
                        href={item.meet_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a00] hover:text-white"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Launch</span>
                      </a>
                    ) : (
                      <span className="text-xs text-slate-600">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <StatusSelect
                      value={item.status || 'New'}
                      options={BOOKING_STATUSES}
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
                        onClick={() => setSelectedBooking(item)}
                        title="Open booking"
                        aria-label="Open booking"
                        className="p-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <InlineDeleteButton
                        onConfirm={() => handleDelete(item.id)}
                        disabled={actionLoading}
                        title="Delete booking"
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
        isOpen={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        eyebrow="Scheduled Meeting"
        title={selectedBooking?.company_name || 'Booking Details'}
        subtitle={
          selectedBooking
            ? `${selectedBooking.full_name} · ${selectedBooking.job_title || 'Executive'}`
            : undefined
        }
        headerRight={
          selectedBooking ? (
            <StatusSelect
              value={selectedBooking.status || 'New'}
              options={BOOKING_STATUSES}
              disabled={actionLoading}
              onChange={(next) => handleUpdateStatus(selectedBooking.id, next)}
            />
          ) : undefined
        }
        footer={
          selectedBooking ? (
            <>
              <InlineDeleteButton
                size="full"
                label="Delete Booking"
                disabled={actionLoading}
                onConfirm={() => handleDelete(selectedBooking.id)}
              />
              <a
                href={`mailto:${selectedBooking.email}?subject=Confirmation: WAL GROUPS Meeting`}
                className="admin-underline-btn inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white py-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Client</span>
              </a>
            </>
          ) : undefined
        }
      >
        {selectedBooking && (
          <>
            <AdminMetaGrid columns={2}>
              <AdminMetaField label="Email">
                <a
                  href={`mailto:${selectedBooking.email}`}
                  className="font-mono text-xs text-[#ff6a00] hover:underline"
                >
                  {selectedBooking.email}
                </a>
              </AdminMetaField>
              <AdminMetaField label="Phone">
                <span className="font-mono text-xs tabular-nums">{selectedBooking.phone}</span>
              </AdminMetaField>
              <AdminMetaField label="Preferred Schedule">
                <span className="font-mono text-xs text-white tabular-nums">
                  {selectedBooking.preferred_date} · {selectedBooking.preferred_time}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Timezone">
                <span>{selectedBooking.timezone || 'America/New_York'}</span>
              </AdminMetaField>
              <AdminMetaField label="Industry / Country">
                <span>
                  {selectedBooking.industry || 'Logistics'} · {selectedBooking.country || 'USA'}
                </span>
              </AdminMetaField>
              <AdminMetaField label="Team / Fleet Size">
                <span>
                  {selectedBooking.company_size || selectedBooking.expected_team_size || '—'}
                </span>
              </AdminMetaField>
            </AdminMetaGrid>

            {selectedBooking.meet_link && (
              <div className="pb-6 border-b border-white/[0.08] flex items-center justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    Video Room
                  </div>
                  <div className="font-mono text-xs text-slate-300 truncate">
                    {selectedBooking.meet_link}
                  </div>
                </div>
                <a
                  href={selectedBooking.meet_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-underline-btn inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6a00] hover:text-white shrink-0 py-1"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Join</span>
                </a>
              </div>
            )}

            {selectedBooking.project_description && (
              <div className="space-y-4">
                <AdminSectionHeading index="01" title="Project Scope" />
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedBooking.project_description}
                </p>
              </div>
            )}
          </>
        )}
      </AdminDrawer>
    </div>
  );
};
