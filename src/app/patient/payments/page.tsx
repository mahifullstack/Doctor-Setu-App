'use client';

import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface PaymentItem {
  id: string;
  bookingId: string;
  doctorName: string;
  date: string;
  fees: number;
  status: string;
  paymentStatus: string;
}

export default function PatientPaymentsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<PaymentItem[]>([]);
  const [loading, setLoading] = useState(true);
=======
  const [rows, setRows] = useState<PaymentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [payingId, setPayingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/patient/appointments');
    const json = (await res.json()) as { success: boolean; data: PaymentItem[] | null };
    if (json.success && json.data) setRows(json.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const payNow = async (item: PaymentItem) => {
<<<<<<< HEAD
    if (!window.confirm(`Proceed to pay ₹${item.fees} for appointment ${item.bookingId}?`)) return;
=======
    setMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    setPayingId(item.id);
    try {
      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'appointment', refId: item.id }),
      });
      const orderJson = (await orderRes.json()) as {
        success: boolean;
        data: { orderId: string; amount: number; testMode: boolean } | null;
        error?: string;
      };
      if (!orderJson.success || !orderJson.data) {
<<<<<<< HEAD
        showToast(orderJson.error || 'Could not initiate payment.', 'error');
=======
        setMsg(orderJson.error || 'Could not initiate payment.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        setPayingId(null);
        return;
      }

      const verifyRes = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'appointment',
          refId: item.id,
          orderId: orderJson.data.orderId,
          paymentId: `pay_test_${Date.now()}`,
        }),
      });
      const verifyJson = (await verifyRes.json()) as { success: boolean; error?: string };
      if (!verifyJson.success) {
<<<<<<< HEAD
        showToast(verifyJson.error || 'Payment verification failed.', 'error');
=======
        setMsg(verifyJson.error || 'Payment verification failed.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        setPayingId(null);
        return;
      }

<<<<<<< HEAD
      showToast(`Payment completed (Test Mode) for ${item.bookingId}.`, 'success');
      setPayingId(null);
      load();
    } catch {
      showToast('Network error during payment.', 'error');
=======
      setMsg(`Payment completed (Test Mode) for ${item.bookingId}.`);
      setPayingId(null);
      load();
    } catch {
      setMsg('Network error during payment.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      setPayingId(null);
    }
  };

  const totalPaid = rows
    .filter((r) => r.paymentStatus === 'paid')
    .reduce((sum, r) => sum + (r.fees || 0), 0);
  const totalDue = rows
    .filter((r) => r.paymentStatus === 'unpaid' && r.status !== 'cancelled')
    .reduce((sum, r) => sum + (r.fees || 0), 0);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Payment History</h1>
          <p className={styles.pageSubtitle}>
            Track consultation fees, complete pending payments, and view receipts.
          </p>
        </div>
        <div className={styles.btnGroup}>
          <span className={`${styles.pill} ${styles.pillApproved}`}>
            Total Paid: ₹{totalPaid}
          </span>
          {totalDue > 0 && (
            <span className={`${styles.pill} ${styles.pillPending}`}>
              Pending Due: ₹{totalDue}
            </span>
          )}
        </div>
      </div>

<<<<<<< HEAD
=======
      {msg && (
        <div
          className={styles.card}
          style={{
            background: 'var(--primary-green-light)',
            color: 'var(--primary-green-dark)',
            fontWeight: 600,
          }}
        >
          {msg}
        </div>
      )}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={styles.card}>
        {loading ? (
          <p>Loading transactions...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Payments table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.doctorName}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{r.date}</td>
                    <td style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>₹{r.fees}</td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          r.paymentStatus === 'paid' ? styles.pillApproved : styles.pillPending
                        }`}
                      >
                        {r.paymentStatus}
                      </span>
                    </td>
                    <td>
                      {r.paymentStatus === 'unpaid' && r.status !== 'cancelled' ? (
                        <button
                          type="button"
                          className={`${styles.btn} ${styles.btnPrimary}`}
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                          disabled={payingId === r.id}
                          onClick={() => payNow(r)}
                        >
                          {payingId === r.id ? 'Processing...' : `Pay ₹${r.fees}`}
                        </button>
                      ) : r.paymentStatus === 'paid' ? (
                        <span className={`${styles.pill} ${styles.pillApproved}`}>
                          Paid
                        </span>
                      ) : (
                        <span className={`${styles.pill} ${styles.pillRejected}`}>
                          Cancelled
                        </span>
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
