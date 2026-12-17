'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '@/views/panel/Panel.module.css';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
}

export default function AdminProfilePage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { user: AdminUser } | null }) => {
        if (json.success && json.data?.user) {
          setUser(json.data.user);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const initials = (user?.name || 'SA')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Profile</h1>
          <p className={styles.pageSubtitle}>
            Manage your Super Admin account details and platform access.
          </p>
        </div>
        <Link href="/admin" className={`${styles.btn} ${styles.btnSecondary}`}>
          ← Back to Dashboard
        </Link>
      </div>

      {loading ? (
<<<<<<< HEAD
        <div className={styles.card} role="status">Loading profile...</div>
=======
        <div className={styles.card}>Loading profile...</div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      ) : (
        <div className={styles.card} style={{ maxWidth: '720px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.15rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px dashed rgba(59, 130, 86, 0.16)',
              marginBottom: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-dark) 100%)',
                color: '#ffffff',
                fontSize: '1.35rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(59, 130, 86, 0.24)',
                flexShrink: 0,
              }}
            >
              {initials || 'SA'}
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                  {user?.name || 'Super Admin'}
                </h2>
                <span className={`${styles.pill} ${styles.pillApproved}`}>
                  Super Admin
                </span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {user?.email || 'admin@doctorsetu.in'}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
<<<<<<< HEAD
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
=======
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              gap: '1rem',
              marginBottom: '1.35rem',
            }}
          >
            <div
              style={{
                background: '#f8fbf9',
                border: '1px solid rgba(59, 130, 86, 0.14)',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Full Name
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.25rem' }}>
                {user?.name || 'Super Admin'}
              </div>
            </div>

            <div
              style={{
                background: '#f8fbf9',
                border: '1px solid rgba(59, 130, 86, 0.14)',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Email Address
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.25rem' }}>
                {user?.email || 'admin@doctorsetu.in'}
              </div>
            </div>

            <div
              style={{
                background: '#f8fbf9',
                border: '1px solid rgba(59, 130, 86, 0.14)',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Mobile Number
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.25rem', fontVariantNumeric: 'tabular-nums' }}>
                {user?.mobile || 'Not set'}
              </div>
            </div>

            <div
              style={{
                background: '#f8fbf9',
                border: '1px solid rgba(59, 130, 86, 0.14)',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Account Status
              </div>
              <div style={{ marginTop: '0.3rem' }}>
                <span className={`${styles.pill} ${styles.pillApproved}`}>Active &amp; Verified</span>
              </div>
            </div>
          </div>

          <div className={styles.btnGroup}>
            <Link href="/admin/approvals" className={`${styles.btn} ${styles.btnPrimary}`}>
              Review Provider Approvals →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

