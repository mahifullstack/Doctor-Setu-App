'use client';

import { useEffect, useState } from 'react';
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
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...patch }),
    });
    load();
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
        {loading ? (
          <p>Loading appointments...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No appointments booked yet.</p>
        ) : (
          <div className={styles.tableWrap}>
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
                {rows.map((r) => (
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

