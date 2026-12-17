'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '@/views/panel/Panel.module.css';

interface PatientRow {
  key: string;
  name: string;
  mobile: string;
  email: string;
  visits: number;
  lastDate: string;
}

export default function ProviderPatientsPage() {
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    fetch('/api/provider/patients')
      .then((res) => {
        if (res.status === 403) {
          setForbidden(true);
          return null;
        }
        return res.json();
      })
      .then((json: { success: boolean; data: PatientRow[] | null } | null) => {
        if (json?.success && json.data) setPatients(json.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (forbidden) {
    return <div className={styles.card}>403 Forbidden: Doctor access only.</div>;
  }

  const filtered = patients.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.mobile.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q)
    );
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Patients</h1>
          <p className={styles.pageSubtitle}>
            View patients who booked consultations with you and their visit history.
          </p>
        </div>
        <span className={`${styles.pill} ${styles.pillApproved}`}>
          Total Patients: {patients.length}
        </span>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            type="text"
            className={styles.input}
            style={{ minWidth: '260px', flex: '1 1 250px', maxWidth: '380px' }}
            placeholder="Search patient by name, mobile, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Loading patients...</p>
        ) : filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No patients found.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Patients table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Visits</th>
                  <th>Last Visit</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const initials = p.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() || '')
                    .join('');
                  return (
                    <tr key={p.key}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <span
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '10px',
                              background: 'var(--primary-green-light)',
                              border: '1px solid rgba(59, 130, 86, 0.2)',
                              color: 'var(--primary-green-dark)',
                              fontSize: '0.76rem',
                              fontWeight: 800,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {initials || 'P'}
                          </span>
                          <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {p.mobile || '—'}
                      </td>
                      <td style={{ color: p.email ? 'var(--text-main)' : 'var(--text-muted)' }}>
                        {p.email || 'Walk-in / Guest'}
                      </td>
                      <td>
                        <span className={`${styles.pill} ${styles.pillApproved}`}>
                          {p.visits} {p.visits === 1 ? 'visit' : 'visits'}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.84rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {formatDate(p.lastDate)}
                      </td>
                      <td>
                        <Link
                          href="/provider/prescriptions"
                          className={styles.btn}
                          style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          Write Rx →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
