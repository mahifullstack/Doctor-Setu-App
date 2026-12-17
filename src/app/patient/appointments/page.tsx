'use client';

import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ApptItem {
  id: string;
  bookingId: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
  paymentStatus: string;
  fees: number;
}

interface LabBookingItem {
  id: string;
  bookingId: string;
  labName: string;
  tests: string[];
  date: string;
  collectionType: string;
  status: string;
  reportFile: string;
  totalAmount: number;
}

export default function PatientAppointmentsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [rows, setRows] = useState<ApptItem[]>([]);
  const [labBookings, setLabBookings] = useState<LabBookingItem[]>([]);
  const [tab, setTab] = useState<'all' | 'upcoming' | 'past'>('all');
=======
  const [rows, setRows] = useState<ApptItem[]>([]);
  const [labBookings, setLabBookings] = useState<LabBookingItem[]>([]);
  const [tab, setTab] = useState<'all' | 'upcoming' | 'past'>('all');
  const [msg, setMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const load = async () => {
    const [apptRes, labRes] = await Promise.all([
      fetch('/api/patient/appointments'),
      fetch('/api/patient/lab-bookings'),
    ]);
    const apptJson = (await apptRes.json()) as { success: boolean; data: ApptItem[] | null };
    if (apptJson.success && apptJson.data) setRows(apptJson.data);

    const labJson = (await labRes.json()) as {
      success: boolean;
      data: { bookings?: LabBookingItem[] } | null;
    };
    if (labJson.success && labJson.data?.bookings) setLabBookings(labJson.data.bookings);
  };

  useEffect(() => {
    load();
  }, []);

  const cancelAppt = async (id: string) => {
<<<<<<< HEAD
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    await fetch('/api/patient/appointments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action: 'cancel' }),
    });
    load();
  };

  const payNow = async (appt: ApptItem) => {
<<<<<<< HEAD
    if (!window.confirm(`Proceed to pay ₹${appt.fees} for appointment ${appt.bookingId}?`)) return;
=======
    setMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const orderRes = await fetch('/api/payments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'appointment', refId: appt.id }),
    });
    const orderJson = (await orderRes.json()) as {
      success: boolean;
      data: { orderId: string; amount: number; testMode: boolean } | null;
    };
    if (!orderJson.success || !orderJson.data) return;

    await fetch('/api/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'appointment',
        refId: appt.id,
        orderId: orderJson.data.orderId,
        paymentId: `pay_test_${Date.now()}`,
      }),
    });
<<<<<<< HEAD
    showToast(`Payment completed (Test Mode) for ${appt.bookingId}.`, 'success');
=======
    setMsg(`Payment completed (Test Mode) for ${appt.bookingId}.`);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    load();
  };

  const upcomingCount = rows.filter((r) => r.status === 'pending' || r.status === 'confirmed').length;
  const pastCount = rows.filter((r) => r.status === 'completed' || r.status === 'cancelled').length;

  const filtered = rows.filter((r) =>
    tab === 'all'
      ? true
      : tab === 'upcoming'
      ? r.status === 'pending' || r.status === 'confirmed'
      : r.status === 'completed' || r.status === 'cancelled'
  );

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Appointments</h1>
          <p className={styles.pageSubtitle}>View upcoming, completed, and cancelled doctor consultations.</p>
        </div>
      </div>

<<<<<<< HEAD
      <div className={styles.toolbar}>
        <button type="button" className={`${styles.btn} ${tab === 'all' ? styles.btnPrimary : ''}`} aria-pressed={tab === 'all'} onClick={() => setTab('all')}>
          All ({rows.length})
        </button>
        <button type="button" className={`${styles.btn} ${tab === 'upcoming' ? styles.btnPrimary : ''}`} aria-pressed={tab === 'upcoming'} onClick={() => setTab('upcoming')}>
          Upcoming ({upcomingCount})
        </button>
        <button type="button" className={`${styles.btn} ${tab === 'past' ? styles.btnPrimary : ''}`} aria-pressed={tab === 'past'} onClick={() => setTab('past')}>
=======
      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.toolbar}>
        <button type="button" className={`${styles.btn} ${tab === 'all' ? styles.btnPrimary : ''}`} onClick={() => setTab('all')}>
          All ({rows.length})
        </button>
        <button type="button" className={`${styles.btn} ${tab === 'upcoming' ? styles.btnPrimary : ''}`} onClick={() => setTab('upcoming')}>
          Upcoming ({upcomingCount})
        </button>
        <button type="button" className={`${styles.btn} ${tab === 'past' ? styles.btnPrimary : ''}`} onClick={() => setTab('past')}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          Past &amp; Cancelled ({pastCount})
        </button>
      </div>

      <div className={styles.card}>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No appointments in this tab.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Doctor appointments table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Doctor</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bookingId}</td>
                    <td>{r.doctorName}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{r.date} • {r.time}</td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          r.status === 'confirmed' || r.status === 'completed'
                            ? styles.pillApproved
                            : r.status === 'pending'
                            ? styles.pillPending
                            : styles.pillRejected
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>₹{r.fees}</span>
                        <span
                          className={`${styles.pill} ${
                            r.paymentStatus === 'paid' ? styles.pillApproved : styles.pillPending
                          }`}
                        >
                          {r.paymentStatus}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.4rem' }}>
                        {r.paymentStatus === 'unpaid' && r.status !== 'cancelled' && (
                          <button
                            type="button"
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            style={{ padding: '0.35rem 0.72rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                            onClick={() => payNow(r)}
                          >
                            Pay ₹{r.fees}
                          </button>
                        )}
                        {(r.status === 'pending' || r.status === 'confirmed') && (
                          <button
                            type="button"
                            className={styles.btn}
                            style={{
                              padding: '0.35rem 0.72rem',
                              fontSize: '0.78rem',
                              whiteSpace: 'nowrap',
                              background: '#fef2f2',
                              color: '#b91c1c',
                              borderColor: '#fecaca',
                            }}
                            onClick={() => cancelAppt(r.id)}
                          >
                            Cancel
                          </button>
                        )}
                        {r.paymentStatus === 'paid' && (r.status === 'completed' || r.status === 'cancelled') && (
                          <span className={`${styles.pill} ${styles.pillApproved}`}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>Paid &amp; Done</span>
                          </span>
                        )}
                        {r.paymentStatus !== 'paid' && r.status === 'cancelled' && (
                          <span className={`${styles.pill} ${styles.pillRejected}`}>Cancelled</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeaderRow} style={{ marginBottom: '0.85rem' }}>
          <div>
            <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>
              Lab Test Bookings ({labBookings.length})
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Track your diagnostic lab tests, sample pickup, and reports.
            </p>
          </div>
        </div>

        {labBookings.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No lab test bookings yet.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Lab bookings table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Laboratory</th>
                  <th>Tests</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                {labBookings.map((lb) => (
                  <tr key={lb.id}>
                    <td style={{ fontWeight: 700 }}>{lb.bookingId}</td>
                    <td style={{ fontWeight: 600 }}>{lb.labName}</td>
                    <td>{lb.tests.join(', ')}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {lb.date} • {lb.collectionType === 'home' ? 'Home Pickup' : 'Lab Visit'}
                    </td>
                    <td style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                      ₹{lb.totalAmount}
                    </td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          lb.status === 'report_ready' || lb.status === 'completed'
                            ? styles.pillApproved
                            : lb.status === 'cancelled'
                            ? styles.pillRejected
                            : styles.pillPending
                        }`}
                      >
                        {lb.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      {lb.reportFile ? (
                        <a
                          href={`/api/reports/${lb.id}`}
                          className={`${styles.btn} ${styles.btnPrimary}`}
                          style={{ padding: '0.35rem 0.72rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          Download PDF
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Pending</span>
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

