'use client';

<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface LabBookingRow {
  id: string;
  bookingId: string;
  patientName: string;
  patientMobile: string;
  labName: string;
  tests: string[];
  date: string;
  collectionType: string;
  status: string;
  totalAmount: number;
}

export default function AdminLabBookingsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<LabBookingRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/lab-bookings');
      const json = (await res.json()) as { success: boolean; data: LabBookingRow[] | null };
      if (json.success && json.data) setRows(json.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/lab-bookings')
      .then((res) => res.json())
      .then((json: { success: boolean; data: LabBookingRow[] | null }) => {
        if (active && json.success && json.data) setRows(json.data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch('/api/admin/lab-bookings', {
=======
  const [rows, setRows] = useState<LabBookingRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/lab-bookings');
    const json = (await res.json()) as { success: boolean; data: LabBookingRow[] | null };
    if (json.success && json.data) setRows(json.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/admin/lab-bookings', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
<<<<<<< HEAD
    if (res.ok) {
      showToast('Lab booking status updated.', 'success');
      await load();
    } else {
      showToast('Failed to update lab booking.', 'error');
    }
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (collectionFilter !== 'all' && r.collectionType !== collectionFilter) return false;
      if (dateFilter && r.date !== dateFilter) return false;
      if (q) {
        return (
          r.bookingId.toLowerCase().includes(q) ||
          r.patientName.toLowerCase().includes(q) ||
          r.patientMobile.toLowerCase().includes(q) ||
          r.labName.toLowerCase().includes(q) ||
          r.tests.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [rows, searchQuery, statusFilter, collectionFilter, dateFilter]);

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    collectionFilter !== 'all' ||
    Boolean(dateFilter);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setCollectionFilter('all');
    setDateFilter('');
=======
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Lab Bookings</h1>
          <p className={styles.pageSubtitle}>Monitor diagnostic test orders and collection progress.</p>
        </div>
      </div>

      <div className={styles.card}>
<<<<<<< HEAD
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 240px' }}
            placeholder="Search booking ID, patient, lab, or test name..."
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
            <option value="booked">Booked</option>
            <option value="sample_collected">Sample Collected</option>
            <option value="processing">Processing</option>
            <option value="report_ready">Report Ready</option>
          </select>
          <select
            className={styles.select}
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value)}
            aria-label="Filter by collection type"
          >
            <option value="all">All Collection Types</option>
            <option value="home">Home Pickup</option>
            <option value="visit">Lab Visit</option>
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
          <p>Loading lab bookings...</p>
        ) : filteredRows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            {rows.length === 0 ? 'No lab bookings yet.' : 'No lab bookings match your filters.'}
          </p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Lab bookings table">
=======
        {loading ? (
          <p>Loading lab bookings...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No lab bookings yet.</p>
        ) : (
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Laboratory</th>
                  <th>Tests</th>
                  <th>Date / Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
<<<<<<< HEAD
                {filteredRows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>
                      <div>{r.patientName}</div>
                      {r.patientMobile && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.patientMobile}</div>
                      )}
                    </td>
=======
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.patientName}</td>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    <td>{r.labName}</td>
                    <td>{r.tests.join(', ')}</td>
                    <td>{r.date} ({r.collectionType})</td>
                    <td>₹{r.totalAmount}</td>
                    <td>
                      <select
                        className={styles.select}
                        value={r.status}
                        onChange={(e) => updateStatus(r.id, e.target.value)}
                      >
                        <option value="booked">Booked</option>
                        <option value="sample_collected">Sample Collected</option>
                        <option value="processing">Processing</option>
                        <option value="report_ready">Report Ready</option>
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
