'use client';

<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ReportRow {
  id: string;
  bookingId: string;
  labName: string;
  tests: string[];
  date: string;
  status: string;
  reportFile: string;
}

export default function PatientReportsPage() {
  const [rows, setRows] = useState<ReportRow[]>([]);
<<<<<<< HEAD
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [reportFilter, setReportFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [labFilter, setLabFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/patient/lab-bookings')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { bookings: ReportRow[] } | null }) => {
        if (active && json.success && json.data?.bookings) {
          setRows(json.data.bookings);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const labOptions = useMemo(() => {
    return Array.from(new Set(rows.map((r) => r.labName).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (reportFilter === 'ready' && !r.reportFile) return false;
      if (reportFilter === 'pending' && r.reportFile) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (labFilter !== 'all' && r.labName !== labFilter) return false;
      if (dateFilter && r.date !== dateFilter) return false;
      if (q) {
        return (
          r.bookingId.toLowerCase().includes(q) ||
          r.labName.toLowerCase().includes(q) ||
          r.tests.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [rows, searchQuery, reportFilter, statusFilter, labFilter, dateFilter]);

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    reportFilter !== 'all' ||
    statusFilter !== 'all' ||
    labFilter !== 'all' ||
    Boolean(dateFilter);

  const resetFilters = () => {
    setSearchQuery('');
    setReportFilter('all');
    setStatusFilter('all');
    setLabFilter('all');
    setDateFilter('');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Lab Reports</h1>
          <p className={styles.pageSubtitle}>
            Search and filter your diagnostic lab bookings and download ready PDF reports.
          </p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 240px' }}
            placeholder="Search booking ID, lab name, or test..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className={styles.select}
            value={reportFilter}
            onChange={(e) => setReportFilter(e.target.value)}
            aria-label="Filter by report availability"
          >
            <option value="all">All Reports</option>
            <option value="ready">Ready to Download</option>
            <option value="pending">Pending Report</option>
          </select>
          <select
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by booking status"
          >
            <option value="all">All Statuses</option>
            <option value="booked">Booked</option>
            <option value="sample_collected">Sample Collected</option>
            <option value="processing">Processing</option>
            <option value="report_ready">Report Ready</option>
          </select>
          <select
            className={styles.select}
            value={labFilter}
            onChange={(e) => setLabFilter(e.target.value)}
            aria-label="Filter by laboratory"
          >
            <option value="all">All Laboratories</option>
            {labOptions.map((lab) => (
              <option key={lab} value={lab}>
                {lab}
              </option>
            ))}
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
          <p>Loading reports...</p>
        ) : filteredRows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            {rows.length === 0 ? 'No lab bookings found.' : 'No reports match your selected filters.'}
          </p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Reports table">
=======

  useEffect(() => {
    fetch('/api/patient/lab-bookings')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { bookings: ReportRow[] } | null }) => {
        if (json.success && json.data?.bookings) setRows(json.data.bookings);
      });
  }, []);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Lab Reports</h1>
      </div>
      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No lab bookings found.</p>
        ) : (
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Laboratory</th>
                  <th>Tests</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Report</th>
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
                    <td>{r.labName}</td>
                    <td>{r.tests.join(', ')}</td>
                    <td>{r.date}</td>
<<<<<<< HEAD
                    <td>
                      <span
                        className={`${styles.pill} ${
                          r.status === 'report_ready' ? styles.pillApproved : styles.pillPending
                        }`}
                      >
                        {r.status.replace(/_/g, ' ')}
                      </span>
                    </td>
=======
                    <td>{r.status.replace('_', ' ')}</td>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    <td>
                      {r.reportFile ? (
                        <a href={`/api/reports/${r.id}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                          Download PDF
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Pending</span>
                      )}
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
