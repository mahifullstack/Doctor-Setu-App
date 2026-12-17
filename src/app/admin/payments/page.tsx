'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface PaymentRow {
  id: string;
  bookingId: string;
  patientName: string;
  doctorName: string;
  fees: number;
  paymentStatus: string;
  date: string;
}

export default function AdminPaymentsPage() {
  const [rows, setRows] = useState<PaymentRow[]>([]);

  useEffect(() => {
    fetch('/api/admin/appointments')
      .then((res) => res.json())
      .then((json: { success: boolean; data: PaymentRow[] | null }) => {
        if (json.success && json.data) setRows(json.data);
      });
  }, []);

  const totalPaid = rows
    .filter((r) => r.paymentStatus === 'paid')
    .reduce((acc, r) => acc + r.fees, 0);
  const totalUnpaid = rows
    .filter((r) => r.paymentStatus === 'unpaid')
    .reduce((acc, r) => acc + r.fees, 0);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Payments</h1>
          <p className={styles.pageSubtitle}>Track consultation fee collections and pending settlements.</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Collected (Paid)</div>
          <div className={styles.statValue}>₹{totalPaid}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Pending (Pay at Clinic)</div>
          <div className={styles.statValue} style={{ color: '#b45309' }}>₹{totalUnpaid}</div>
        </div>
      </div>

      <div className={styles.card}>
<<<<<<< HEAD
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Payments table">
=======
        <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                  <td>{r.patientName}</td>
                  <td>{r.doctorName}</td>
                  <td>{r.date}</td>
                  <td>₹{r.fees}</td>
                  <td>
                    <span className={`${styles.pill} ${r.paymentStatus === 'paid' ? styles.pillApproved : styles.pillPending}`}>
                      {r.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

