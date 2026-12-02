'use client';

import { useEffect, useState } from 'react';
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
  const [rows, setRows] = useState<HomeRow[]>([]);
  const [forbidden, setForbidden] = useState(false);

  const load = async () => {
    const res = await fetch('/api/provider/lab-bookings');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: HomeRow[] | null };
    if (json.success && json.data) {
      setRows(json.data.filter((r) => r.collectionType === 'home'));
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Home Sample Collection Requests</h1>
      </div>
      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No home sample collection requests yet.</p>
        ) : (
          <div className={styles.tableWrap}>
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
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.patientName}</td>
                    <td>{r.patientMobile}</td>
                    <td>{r.address || 'Registered Address'}</td>
                    <td>{r.date}</td>
                    <td>{r.status}</td>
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

