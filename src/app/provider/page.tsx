'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
<<<<<<< HEAD
import { DashboardGreeting } from '@/views/components/DashboardGreeting/DashboardGreeting';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ProviderOverview {
  type: 'doctor' | 'lab';
  rating: number;
  reviewsCount: number;
  unreadNotifications: number;
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  earnings: number;
}

interface RecentBooking {
  id: string;
  bookingId: string;
  patientName: string;
  date: string;
  time?: string;
  collectionType?: string;
  status: string;
}

export default function ProviderDashboardPage() {
  const [data, setData] = useState<ProviderOverview | null>(null);
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([]);

  useEffect(() => {
    fetch('/api/provider/overview')
      .then((res) => res.json())
      .then((json: { success: boolean; data: ProviderOverview | null }) => {
        if (json.success && json.data) {
          setData(json.data);
          const listUrl =
            json.data.type === 'doctor'
              ? '/api/provider/appointments'
              : '/api/provider/lab-bookings';
          fetch(listUrl)
            .then((r) => r.json())
            .then((listJson: { success: boolean; data: RecentBooking[] | null }) => {
              if (listJson.success && listJson.data) {
                setRecentBookings(listJson.data.slice(0, 5));
              }
            })
            .catch(() => {});
        }
      });
  }, []);

<<<<<<< HEAD
  if (!data) return <div className={styles.card} role="status">Loading provider dashboard...</div>;
=======
  if (!data) return <div className={styles.card}>Loading provider dashboard...</div>;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const isDoctor = data.type === 'doctor';
  const bookingsHref = isDoctor ? '/provider/appointments' : '/provider/lab-bookings';
  const confirmedOrActive = Math.max(
    0,
    data.totalBookings - data.pendingBookings - data.completedBookings
  );
  const maxVal = Math.max(1, data.totalBookings);

  const breakdown = [
    { label: 'Pending Action', value: data.pendingBookings, color: '#f59e0b' },
    { label: 'Confirmed / Active', value: confirmedOrActive, color: 'var(--primary-green)' },
    { label: 'Completed', value: data.completedBookings, color: '#10b981' },
  ];

  return (
    <div>
<<<<<<< HEAD
      <DashboardGreeting role={data.type} />
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>
            {isDoctor ? 'Doctor Dashboard' : 'Laboratory Dashboard'}
          </h1>
          <p className={styles.pageSubtitle}>
            Manage your{' '}
            {isDoctor
              ? 'schedule, appointments & prescriptions.'
              : 'tests, bookings & reports.'}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link href="/" className={`${styles.btn} ${styles.btnSecondary}`}>
            View Live Site ↗
          </Link>
          <Link href={bookingsHref} className={`${styles.btn} ${styles.btnPrimary}`}>
            View Bookings →
          </Link>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <Link href={bookingsHref} className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Total Bookings</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{data.totalBookings}</div>
          <div className={styles.statMeta}>All scheduled visits</div>
        </Link>

        <Link href={bookingsHref} className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Pending Action</div>
            <span className={`${styles.statIconBadge} ${styles.statIconAmber}`} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue} style={{ color: '#b45309' }}>
            {data.pendingBookings}
          </div>
          <div className={styles.statMeta}>
            {data.pendingBookings > 0 ? 'Needs attention' : 'All caught up'}
          </div>
        </Link>

        <Link href={bookingsHref} className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Completed</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{data.completedBookings}</div>
          <div className={styles.statMeta}>Successfully served</div>
        </Link>

        <Link href="/provider/earnings" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Total Earnings</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>₹{data.earnings}</div>
          <div className={styles.statMeta}>Platform payouts</div>
        </Link>

        <Link href="/provider/reviews" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Rating</div>
            <span className={`${styles.statIconBadge} ${styles.statIconAmber}`} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{data.rating}</div>
          <div className={styles.statMeta}>{data.reviewsCount} patient reviews</div>
        </Link>
      </div>

      <div className={styles.dashboardTwoCol}>
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>
                Booking Status Breakdown
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Overview of your {isDoctor ? 'appointments' : 'diagnostic bookings'}
              </p>
            </div>
            <Link href={bookingsHref} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
              View All →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {breakdown.map((bar) => (
              <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    {bar.label}
                  </span>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                    {bar.value}
                  </span>
                </div>
                <div style={{ background: '#eef3f0', borderRadius: '9999px', height: '9px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${Math.round((bar.value / maxVal) * 100)}%`,
                      height: '100%',
                      background: bar.color,
                      borderRadius: '9999px',
                      transition: 'width 0.5s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px dashed rgba(59, 130, 86, 0.14)',
              display: 'flex',
              gap: '0.55rem',
              flexWrap: 'wrap',
            }}
          >
            <Link
              href={isDoctor ? '/provider/schedule' : '/provider/tests'}
              className={styles.btn}
              style={{ fontSize: '0.8rem' }}
            >
              {isDoctor ? 'Manage Schedule' : 'Manage Tests'}
            </Link>
            <Link
              href={isDoctor ? '/provider/prescriptions' : '/provider/packages'}
              className={styles.btn}
              style={{ fontSize: '0.8rem' }}
            >
              {isDoctor ? 'Write Prescription' : 'Health Packages'}
            </Link>
            <Link href="/provider/profile" className={styles.btn} style={{ fontSize: '0.8rem' }}>
              My Profile
            </Link>
          </div>
        </div>

        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>
                {isDoctor ? 'Recent Appointments' : 'Recent Lab Bookings'}
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Latest patient bookings assigned to you
              </p>
            </div>
            <Link href={bookingsHref} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
              Manage →
            </Link>
          </div>

<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Recent bookings table" style={{ marginTop: '0.65rem' }}>
=======
          <div className={styles.tableWrap} style={{ marginTop: '0.65rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem' }}>
                      No bookings yet.
                    </td>
                  </tr>
                ) : (
                  recentBookings.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{b.patientName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {b.bookingId}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                        {b.date}
                        {b.time ? ` • ${b.time}` : ''}
                      </td>
                      <td>
                        <span
                          className={`${styles.pill} ${
                            b.status === 'completed' || b.status === 'confirmed'
                              ? styles.pillApproved
                              : b.status === 'pending'
                              ? styles.pillPending
                              : styles.pillRejected
                          }`}
                        >
                          {b.status}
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
