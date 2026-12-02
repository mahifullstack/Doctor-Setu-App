'use client';

import { useEffect, useState } from 'react';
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
  const [rows, setRows] = useState<BookingRow[]>([]);
  const [forbidden, setForbidden] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/provider/lab-bookings');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: BookingRow[] | null };
    if (json.success && json.data) setRows(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/provider/lab-bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    load();
  };

  const uploadReport = async (bookingId: string, file: File) => {
    setMsg('');
    const fd = new FormData();
    fd.append('bookingId', bookingId);
    fd.append('report', file);
    const res = await fetch('/api/provider/upload-report', { method: 'POST', body: fd });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
      setMsg('Report uploaded & patient notified!');
      load();
    } else {
      setMsg(json.error || 'Upload failed');
    }
  };

  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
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
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.patientName}</td>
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

