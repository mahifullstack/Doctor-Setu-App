'use client';

<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface AppointmentRow {
  id: string;
  bookingId: string;
  patientName: string;
  phoneNumber: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
  paymentStatus: string;
  fees: number;
}

export default function AdminAppointmentsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/appointments');
      const json = (await res.json()) as { success: boolean; data: AppointmentRow[] | null };
      if (json.success && json.data) setRows(json.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/appointments')
      .then((res) => res.json())
      .then((json: { success: boolean; data: AppointmentRow[] | null }) => {
        if (active && json.success && json.data) setRows(json.data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateRow = async (id: string, patch: { status?: string; paymentStatus?: string }) => {
    const res = await fetch('/api/admin/appointments', {
=======
  const [rows, setRows] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/appointments');
    const json = (await res.json()) as { success: boolean; data: AppointmentRow[] | null };
    if (json.success && json.data) setRows(json.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateRow = async (id: string, patch: { status?: string; paymentStatus?: string }) => {
    await fetch('/api/admin/appointments', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...patch }),
    });
<<<<<<< HEAD
    if (res.ok) {
      showToast('Appointment updated.', 'success');
      await load();
    } else {
      showToast('Failed to update appointment.', 'error');
    }
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (paymentFilter !== 'all' && r.paymentStatus !== paymentFilter) return false;
      if (dateFilter && r.date !== dateFilter) return false;
      if (q) {
        return (
          r.bookingId.toLowerCase().includes(q) ||
          r.patientName.toLowerCase().includes(q) ||
          r.phoneNumber.toLowerCase().includes(q) ||
          r.doctorName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [rows, searchQuery, statusFilter, paymentFilter, dateFilter]);

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    paymentFilter !== 'all' ||
    Boolean(dateFilter);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPaymentFilter('all');
    setDateFilter('');
=======
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Appointments</h1>
          <p className={styles.pageSubtitle}>All doctor consultations and booking statuses.</p>
        </div>
      </div>

      <div className={styles.card}>
<<<<<<< HEAD
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 240px' }}
            placeholder="Search booking ID, patient, phone, or doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            className={styles.select}
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            aria-label="Filter by payment"
          >
            <option value="all">All Payments</option>
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
            <option value="refunded">Refunded</option>
          </select>
          <input
            type="date"
            className={styles.input}
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by date"
          />
          {hasFilters && (
            <button type="button" className={styles.btn} onClick={resetFilters}>
              Reset
            </button>
          )}
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Showing {filteredRows.length} of {rows.length}
          </span>
        </div>

        {loading ? (
          <p>Loading appointments...</p>
        ) : filteredRows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            {rows.length === 0 ? 'No appointments booked yet.' : 'No appointments match your filters.'}
          </p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Appointments table">
=======
        {loading ? (
          <p>Loading appointments...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No appointments booked yet.</p>
        ) : (
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date & Time</th>
                  <th>Fees</th>
                  <th>Status</th>
                  <th>Payment</th>
                </tr>
              </thead>
              <tbody>
<<<<<<< HEAD
                {filteredRows.map((r) => (
=======
                {rows.map((r) => (
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>
                      <div>{r.patientName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.phoneNumber}</div>
                    </td>
                    <td>{r.doctorName}</td>
                    <td>{r.date} • {r.time}</td>
                    <td>₹{r.fees}</td>
                    <td>
                      <select
                        className={styles.select}
                        value={r.status}
                        onChange={(e) => updateRow(r.id, { status: e.target.value })}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <select
                        className={styles.select}
                        value={r.paymentStatus}
                        onChange={(e) => updateRow(r.id, { paymentStatus: e.target.value })}
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
<<<<<<< HEAD
=======

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
