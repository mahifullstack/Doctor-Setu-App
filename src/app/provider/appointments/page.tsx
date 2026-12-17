'use client';

<<<<<<< HEAD
import { Dialog } from '@/views/components/Dialog/Dialog';

import { useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ApptRow {
  id: string;
  bookingId: string;
  patientName: string;
  phoneNumber: string;
  date: string;
  time: string;
  status: string;
  fees: number;
}

export default function ProviderAppointmentsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [rows, setRows] = useState<ApptRow[]>([]);
  const [forbidden, setForbidden] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState<ApptRow | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  const load = async () => {
    const res = await fetch('/api/provider/appointments');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: ApptRow[] | null };
    if (json.success && json.data) setRows(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const updateAppt = async (id: string, patch: { status?: string; date?: string; time?: string }) => {
<<<<<<< HEAD
    if (
      patch.status === 'cancelled' &&
      !window.confirm('Are you sure you want to reject/cancel this appointment?')
    ) {
      return;
    }
    const res = await fetch('/api/provider/appointments', {
=======
    await fetch('/api/provider/appointments', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...patch }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast(
        patch.status ? `Appointment ${patch.status}.` : 'Appointment rescheduled.',
        'success'
      );
      load();
    } else {
      showToast(json.error || 'Failed to update appointment.', 'error');
    }
=======
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  if (forbidden) {
    return <div className={styles.card}>403 Forbidden: Only Doctor providers can access appointments.</div>;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Appointments</h1>
          <p className={styles.pageSubtitle}>Accept, reject, reschedule, or complete patient consultations.</p>
        </div>
      </div>

      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No appointments yet.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Appointments table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Date & Time</th>
                  <th>Fees</th>
                  <th>Status</th>
                  <th>Actions</th>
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
                    <td>{r.date} • {r.time}</td>
                    <td>₹{r.fees}</td>
                    <td>
                      <span
                        className={`${styles.pill} ${r.status === 'confirmed' || r.status === 'completed'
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
                      {r.status === 'completed' ? (
                        <span
                          className={`${styles.pill} ${styles.pillApproved}`}
                          style={{ border: '1px solid rgba(59, 130, 86, 0.22)' }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>Completed</span>
                        </span>
                      ) : r.status === 'cancelled' ? (
                        <span
                          className={`${styles.pill} ${styles.pillRejected}`}
                          style={{ border: '1px solid #fecaca' }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                          <span>Rejected</span>
                        </span>
                      ) : (
                        <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.4rem' }}>
                          {r.status === 'pending' && (
                            <button
                              type="button"
                              className={`${styles.btn} ${styles.btnPrimary}`}
                              style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                              onClick={() => updateAppt(r.id, { status: 'confirmed' })}
                            >
                              Accept
                            </button>
                          )}
                          <button
                            type="button"
                            className={styles.btn}
                            style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                            onClick={() => {
                              setRescheduleTarget(r);
                              setNewDate(r.date);
                              setNewTime(r.time);
                            }}
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                            onClick={() => updateAppt(r.id, { status: 'completed' })}
                          >
                            Complete
                          </button>
                          <button
                            type="button"
                            className={styles.btn}
                            style={{
                              padding: '0.35rem 0.7rem',
                              fontSize: '0.78rem',
                              whiteSpace: 'nowrap',
                              background: '#fef2f2',
                              color: '#b91c1c',
                              borderColor: '#fecaca',
                            }}
                            onClick={() => updateAppt(r.id, { status: 'cancelled' })}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {rescheduleTarget && (
<<<<<<< HEAD
        <Dialog titleId="reschedule-title" onDismiss={() => setRescheduleTarget(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '420px' }}>
            <h2 id="reschedule-title" className={styles.cardTitle}>Reschedule Appointment</h2>
=======
        <div className={styles.modalOverlay} onClick={() => setRescheduleTarget(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.cardTitle}>Reschedule Appointment</h2>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input type="date" className={styles.input} value={newDate} onChange={(e) => setNewDate(e.target.value)} />
              <input type="text" className={styles.input} placeholder="e.g. 05:00 PM" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  onClick={async () => {
                    await updateAppt(rescheduleTarget.id, { date: newDate, time: newTime, status: 'confirmed' });
                    setRescheduleTarget(null);
                  }}
                >
                  Save
                </button>
                <button type="button" className={styles.btn} onClick={() => setRescheduleTarget(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
<<<<<<< HEAD
        </Dialog>
=======
        </div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      )}
    </div>
  );
}

