'use client';

<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface BookingRow {
  id: string;
  bookingId: string;
  patientName: string;
  patientMobile: string;
  tests: string[];
  date: string;
  collectionType: string;
  status: string;
  reportFile: string;
}

export default function ProviderLabBookingsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<BookingRow[]>([]);
  const [forbidden, setForbidden] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [reportFilter, setReportFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const load = useCallback(async () => {
=======
  const [rows, setRows] = useState<BookingRow[]>([]);
  const [forbidden, setForbidden] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch('/api/provider/lab-bookings');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: BookingRow[] | null };
    if (json.success && json.data) setRows(json.data);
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
      .then((json: { success: boolean; data: BookingRow[] | null } | null) => {
        if (active && json?.success && json.data) setRows(json.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch('/api/provider/lab-bookings', {
=======
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/provider/lab-bookings', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
<<<<<<< HEAD
    if (res.ok) {
      showToast('Booking status updated.', 'success');
      await load();
    } else {
      showToast('Failed to update status.', 'error');
    }
  };

  const uploadReport = async (bookingId: string, file: File) => {
=======
    load();
  };

  const uploadReport = async (bookingId: string, file: File) => {
    setMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const fd = new FormData();
    fd.append('bookingId', bookingId);
    fd.append('report', file);
    const res = await fetch('/api/provider/upload-report', { method: 'POST', body: fd });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
<<<<<<< HEAD
      showToast('Report uploaded & patient notified!', 'success');
      await load();
    } else {
      showToast(json.error || 'Upload failed', 'error');
    }
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (collectionFilter !== 'all' && r.collectionType !== collectionFilter) return false;
      if (reportFilter === 'uploaded' && !r.reportFile) return false;
      if (reportFilter === 'pending' && r.reportFile) return false;
      if (dateFilter && r.date !== dateFilter) return false;
      if (q) {
        return (
          r.bookingId.toLowerCase().includes(q) ||
          r.patientName.toLowerCase().includes(q) ||
          r.patientMobile.toLowerCase().includes(q) ||
          r.tests.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [rows, searchQuery, statusFilter, collectionFilter, reportFilter, dateFilter]);

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    collectionFilter !== 'all' ||
    reportFilter !== 'all' ||
    Boolean(dateFilter);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setCollectionFilter('all');
    setReportFilter('all');
    setDateFilter('');
  };

=======
      setMsg('Report uploaded & patient notified!');
      load();
    } else {
      setMsg(json.error || 'Upload failed');
    }
  };

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
<<<<<<< HEAD
        <div>
          <h1 className={styles.pageTitle}>Test Bookings &amp; Report Upload</h1>
          <p className={styles.pageSubtitle}>Search and filter patient test orders, update status, and upload reports.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 240px' }}
            placeholder="Search booking ID, patient, mobile, or test..."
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
          <select
            className={styles.select}
            value={reportFilter}
            onChange={(e) => setReportFilter(e.target.value)}
            aria-label="Filter by report status"
          >
            <option value="all">All Reports</option>
            <option value="uploaded">Uploaded</option>
            <option value="pending">Pending Upload</option>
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
            {rows.length === 0 ? 'No lab test bookings yet.' : 'No test bookings match your filters.'}
          </p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Lab bookings table">
=======
        <h1 className={styles.pageTitle}>Test Bookings & Report Upload</h1>
      </div>

      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No lab test bookings yet.</p>
        ) : (
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Tests</th>
                  <th>Date / Type</th>
                  <th>Status</th>
                  <th>Upload Report (PDF)</th>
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
                    <td>{r.tests.join(', ')}</td>
                    <td>{r.date} ({r.collectionType})</td>
                    <td>
                      <select className={styles.select} value={r.status} onChange={(e) => updateStatus(r.id, e.target.value)}>
                        <option value="booked">Booked</option>
                        <option value="sample_collected">Sample Collected</option>
                        <option value="processing">Processing</option>
                        <option value="report_ready">Report Ready</option>
                      </select>
                    </td>
                    <td>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadReport(r.id, f);
                        }}
                      />
                      {r.reportFile && <span style={{ fontSize: '0.78rem', color: 'var(--primary-green-dark)' }}> ✅ Uploaded</span>}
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
