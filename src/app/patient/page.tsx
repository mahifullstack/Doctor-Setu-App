'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
<<<<<<< HEAD
import { DashboardGreeting } from '@/views/components/DashboardGreeting/DashboardGreeting';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface RecentAppt {
  id: string;
  bookingId?: string;
  doctorName?: string;
  date: string;
  time?: string;
  status: string;
}

export default function PatientDashboardPage() {
  const [apptsCount, setApptsCount] = useState(0);
  const [labsCount, setLabsCount] = useState(0);
  const [rxCount, setRxCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [recentAppts, setRecentAppts] = useState<RecentAppt[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/patient/appointments').then((r) => r.json()),
      fetch('/api/patient/lab-bookings').then((r) => r.json()),
      fetch('/api/patient/prescriptions').then((r) => r.json()),
      fetch('/api/patient/notifications').then((r) => r.json()),
    ]).then(([a, l, p, n]) => {
      if (a.success && Array.isArray(a.data)) {
        setApptsCount(a.data.length);
        setRecentAppts(a.data.slice(0, 5));
      }
      if (l.success && l.data?.bookings) setLabsCount(l.data.bookings.length);
      if (p.success && Array.isArray(p.data)) setRxCount(p.data.length);
      if (n.success && Array.isArray(n.data)) {
        setUnreadCount(n.data.filter((x: { isRead: boolean }) => !x.isRead).length);
      }
    });
  }, []);

  const quickActions = [
    {
      href: '/patient/find-doctor',
      title: 'Find a Specialist',
      desc: 'Browse verified doctors & clinic slots',
    },
    {
      href: '/patient/lab-booking',
      title: 'Book Lab Test',
      desc: '30-min doorstep sample pickup',
    },
    {
      href: '/patient/reports',
      title: 'My Lab Reports',
      desc: 'Download verified diagnostic PDFs',
    },
    {
      href: '/patient/prescriptions',
      title: 'Prescriptions',
      desc: 'Access digital doctor prescriptions',
    },
  ];

  return (
    <div>
<<<<<<< HEAD
      <DashboardGreeting role="patient" />
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Patient Dashboard</h1>
          <p className={styles.pageSubtitle}>
            Manage your appointments, lab reports, and digital prescriptions.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link href="/" className={`${styles.btn} ${styles.btnSecondary}`}>
            View Live Site ↗
          </Link>
          <Link href="/patient/book" className={`${styles.btn} ${styles.btnPrimary}`}>
            + Book Appointment
          </Link>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <Link href="/patient/appointments" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Appointments</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{apptsCount}</div>
          <div className={styles.statMeta}>Doctor consultations</div>
        </Link>

        <Link href="/patient/lab-booking" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Lab Bookings</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3h6" />
                <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{labsCount}</div>
          <div className={styles.statMeta}>Diagnostic tests</div>
        </Link>

        <Link href="/patient/prescriptions" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Prescriptions</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{rxCount}</div>
          <div className={styles.statMeta}>Digital Rx locker</div>
        </Link>

        <Link href="/patient/notifications" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Unread Alerts</div>
            <span
              className={`${styles.statIconBadge} ${unreadCount > 0 ? styles.statIconAmber : ''}`}
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue} style={unreadCount > 0 ? { color: '#b45309' } : undefined}>
            {unreadCount}
          </div>
          <div className={styles.statMeta}>
            {unreadCount > 0 ? 'New updates' : 'All caught up'}
          </div>
        </Link>
      </div>

      <div className={styles.dashboardTwoCol}>
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>
                Quick Care Actions
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Fast access to consultations &amp; diagnostics
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.75rem',
              marginTop: '1rem',
            }}
          >
            {quickActions.map((act) => (
              <Link
                key={act.href}
                href={act.href}
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: '12px',
                  background: '#f8fbf9',
                  border: '1px solid rgba(59, 130, 86, 0.14)',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                }}
              >
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
                  {act.title} →
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
                  {act.desc}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>
                Recent Appointments
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Your upcoming and past doctor visits
              </p>
            </div>
            <Link
              href="/patient/appointments"
              style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}
            >
              View All →
            </Link>
          </div>

<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Recent appointments table" style={{ marginTop: '0.65rem' }}>
=======
          <div className={styles.tableWrap} style={{ marginTop: '0.65rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Schedule</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppts.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem' }}>
                      No appointments booked yet.{' '}
                      <Link href="/patient/book" style={{ color: 'var(--primary-green-dark)', fontWeight: 700 }}>
                        Book your first visit →
                      </Link>
                    </td>
                  </tr>
                ) : (
                  recentAppts.map((a) => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600 }}>{a.doctorName || 'Specialist'}</td>
                      <td style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                        {a.date}
                        {a.time ? ` • ${a.time}` : ''}
                      </td>
                      <td>
                        <span
                          className={`${styles.pill} ${
                            a.status === 'confirmed' || a.status === 'completed'
                              ? styles.pillApproved
                              : a.status === 'pending'
                              ? styles.pillPending
                              : styles.pillRejected
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
