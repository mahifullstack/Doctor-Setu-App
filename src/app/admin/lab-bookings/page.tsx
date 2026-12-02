'use client';

import { useEffect, useState } from 'react';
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
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    load();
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
        {loading ? (
          <p>Loading lab bookings...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No lab bookings yet.</p>
        ) : (
          <div className={styles.tableWrap}>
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
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.patientName}</td>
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

