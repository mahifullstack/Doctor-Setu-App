'use client';

import { useEffect, useState } from 'react';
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
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.labName}</td>
                    <td>{r.tests.join(', ')}</td>
                    <td>{r.date}</td>
                    <td>{r.status.replace('_', ' ')}</td>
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

