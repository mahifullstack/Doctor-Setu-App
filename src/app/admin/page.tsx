'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '@/views/panel/Panel.module.css';

interface OverviewData {
  counts: {
    doctors: number;
    labs: number;
    patients: number;
    appointments: number;
    labBookings: number;
    pendingRequests: number;
  };
  recentRegistrations: {
    id: string;
    name: string;
    email: string;
    type: 'doctor' | 'lab';
    status: string;
    createdAt: string;
  }[];
  appointmentChart: { label: string; value: number }[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then((res) => res.json())
      .then((json: { success: boolean; data: OverviewData | null }) => {
        if (json.success && json.data) setData(json.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
<<<<<<< HEAD
    return <div className={styles.card} role="status">Loading dashboard metrics...</div>;
=======
    return <div className={styles.card}>Loading dashboard metrics...</div>;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  }

  const counts = data?.counts || {
    doctors: 0,
    labs: 0,
    patients: 0,
    appointments: 0,
    labBookings: 0,
    pendingRequests: 0,
  };

  const maxChart = Math.max(1, ...(data?.appointmentChart.map((c) => c.value) || [1]));

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Super Admin Dashboard</h1>
          <p className={styles.pageSubtitle}>
            Monitor platform health, provider approvals, and bookings in real time.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link href="/" className={`${styles.btn} ${styles.btnSecondary}`}>
            View Live Site ↗
          </Link>
          {counts.pendingRequests > 0 ? (
            <Link href="/admin/approvals" className={`${styles.btn} ${styles.btnPrimary}`}>
              Review {counts.pendingRequests} Pending Request(s) →
            </Link>
          ) : (
            <Link href="/admin/approvals" className={`${styles.btn} ${styles.btnPrimary}`}>
              Approval Queue →
            </Link>
          )}
        </div>
      </div>

      <div className={styles.statsGrid}>
        <Link href="/admin/doctors" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Total Doctors</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{counts.doctors}</div>
          <div className={styles.statMeta}>Verified specialists</div>
        </Link>

        <Link href="/admin/labs" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Total Laboratories</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3h6" />
                <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{counts.labs}</div>
          <div className={styles.statMeta}>Diagnostic centers</div>
        </Link>

        <Link href="/admin/patients" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Registered Patients</div>
            <span className={styles.statIconBadge} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue}>{counts.patients}</div>
          <div className={styles.statMeta}>Active accounts</div>
        </Link>

        <Link href="/admin/appointments" className={styles.statCard} style={{ textDecoration: 'none' }}>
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
          <div className={styles.statValue}>{counts.appointments}</div>
          <div className={styles.statMeta}>Lab bookings: {counts.labBookings}</div>
        </Link>

        <Link href="/admin/approvals" className={styles.statCard} style={{ textDecoration: 'none' }}>
          <div className={styles.statTopRow}>
            <div className={styles.statLabel}>Pending Approvals</div>
            <span className={`${styles.statIconBadge} ${styles.statIconAmber}`} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
          </div>
          <div className={styles.statValue} style={{ color: '#b45309' }}>
            {counts.pendingRequests}
          </div>
          <div className={styles.statMeta}>
            {counts.pendingRequests > 0 ? 'Action required' : 'All caught up'}
          </div>
        </Link>
      </div>

      <div className={styles.dashboardTwoCol}>
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>Appointment Status Breakdown</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Live distribution across all consultations</p>
            </div>
            <Link href="/admin/appointments" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
              View All →
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {(data?.appointmentChart || []).map((bar) => {
              const barColor =
                bar.label === 'Pending'
                  ? '#f59e0b'
                  : bar.label === 'Confirmed'
                  ? 'var(--primary-green)'
                  : bar.label === 'Completed'
                  ? '#10b981'
                  : '#ef4444';
              const pct = Math.round((bar.value / maxChart) * 100);
              return (
                <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>{bar.label}</span>
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--text-main)' }}>{bar.value}</span>
                  </div>
                  <div style={{ background: '#eef3f0', borderRadius: '9999px', height: '9px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: barColor,
                        borderRadius: '9999px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.card} style={{ marginBottom: 0 }}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardTitle} style={{ marginBottom: '0.15rem' }}>Recent Provider Registrations</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Latest doctor &amp; laboratory onboarding</p>
            </div>
            <Link href="/admin/approvals" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
              Manage →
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
                  <th>Name</th>
                  <th>Email</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(data?.recentRegistrations || []).length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem' }}>
                      No recent registrations yet.
                    </td>
                  </tr>
                ) : (
                  (data?.recentRegistrations || []).map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
                      <td>{item.email}</td>
                      <td style={{ textTransform: 'capitalize' }}>{item.type}</td>
                      <td>
                        <span
                          className={`${styles.pill} ${
                            item.status === 'approved'
                              ? styles.pillApproved
                              : item.status === 'pending'
                              ? styles.pillPending
                              : styles.pillRejected
                          }`}
                        >
                          {item.status}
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

