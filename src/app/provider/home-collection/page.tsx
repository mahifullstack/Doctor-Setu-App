'use client';

<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface HomeRow {
  id: string;
  bookingId: string;
  patientName: string;
  patientMobile: string;
  address: string;
  date: string;
  collectionType: string;
  status: string;
}

export default function ProviderHomeCollectionPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<HomeRow[]>([]);
  const [forbidden, setForbidden] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const load = useCallback(async () => {
=======
  const [rows, setRows] = useState<HomeRow[]>([]);
  const [forbidden, setForbidden] = useState(false);

  const load = async () => {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch('/api/provider/lab-bookings');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: HomeRow[] | null };
    if (json.success && json.data) {
      setRows(json.data.filter((r) => r.collectionType === 'home'));
    }
<<<<<<< HEAD
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/provider/lab-bookings')
      .then((res) => {
        if (res.status === 403) {
          if (active) setForbidden(true);
          return null;
        }
        return res.json();
      })
      .then((json: { success: boolean; data: HomeRow[] | null } | null) => {
        if (active && json?.success && json.data) {
          setRows(json.data.filter((r) => r.collectionType === 'home'));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch('/api/provider/lab-bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      showToast('Home collection status updated.', 'success');
      await load();
    } else {
      showToast('Failed to update status.', 'error');
    }
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (dateFilter && r.date !== dateFilter) return false;
      if (q) {
        return (
          r.bookingId.toLowerCase().includes(q) ||
          r.patientName.toLowerCase().includes(q) ||
          r.patientMobile.toLowerCase().includes(q) ||
          r.address.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [rows, searchQuery, statusFilter, dateFilter]);

  const hasFilters = Boolean(searchQuery.trim()) || statusFilter !== 'all' || Boolean(dateFilter);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setDateFilter('');
  };

=======
  };

  useEffect(() => {
    load();
  }, []);

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
<<<<<<< HEAD
        <div>
          <h1 className={styles.pageTitle}>Home Sample Collection Requests</h1>
          <p className={styles.pageSubtitle}>Search and filter doorstep sample pickup requests by status, date, or address.</p>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 240px' }}
            placeholder="Search booking ID, patient, mobile, or address..."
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

        {filteredRows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            {rows.length === 0 ? 'No home sample collection requests yet.' : 'No requests match your filters.'}
          </p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Home collection table">
=======
        <h1 className={styles.pageTitle}>Home Sample Collection Requests</h1>
      </div>
      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No home sample collection requests yet.</p>
        ) : (
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Mobile</th>
                  <th>Pickup Address</th>
                  <th>Date</th>
                  <th>Status</th>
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
                    <td>{r.patientName}</td>
                    <td>{r.patientMobile}</td>
                    <td>{r.address || 'Registered Address'}</td>
                    <td>{r.date}</td>
<<<<<<< HEAD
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
=======
                    <td>{r.status}</td>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
