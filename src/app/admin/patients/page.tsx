'use client';

import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface PatientRow {
  id: string;
  name: string;
  email: string;
  mobile: string;
  isActive: boolean;
}

export default function AdminPatientsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'blocked'>('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/patients');
    const json = (await res.json()) as { success: boolean; data: PatientRow[] | null };
    if (json.success && json.data) setPatients(json.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleBlock = async (id: string, isActive: boolean) => {
<<<<<<< HEAD
    const actionLabel = isActive ? 'unblock' : 'block';
    if (!window.confirm(`Are you sure you want to ${actionLabel} this patient?`)) return;
    const res = await fetch('/api/admin/patients', {
=======
    await fetch('/api/admin/patients', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isActive }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast(`Patient ${isActive ? 'unblocked' : 'blocked'} successfully.`, 'success');
      load();
    } else {
      showToast(json.error || 'Failed to update patient status.', 'error');
    }
=======
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  const activeCount = patients.filter((p) => p.isActive).length;
  const blockedCount = patients.length - activeCount;

  const filteredPatients = patients.filter((p) => {
    if (statusFilter === 'active' && !p.isActive) return false;
    if (statusFilter === 'blocked' && p.isActive) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.mobile.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Patients</h1>
          <p className={styles.pageSubtitle}>View registered patients and manage account access.</p>
        </div>
        <div className={styles.btnGroup}>
          <span className={`${styles.pill} ${styles.pillApproved}`}>
            Active: {activeCount}
          </span>
          {blockedCount > 0 && (
            <span className={`${styles.pill} ${styles.pillRejected}`}>
              Blocked: {blockedCount}
            </span>
          )}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar} style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <input
            type="text"
            className={styles.input}
            style={{ minWidth: '260px', flex: '1 1 250px', maxWidth: '380px' }}
            placeholder="Search patient by name, email, or mobile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
<<<<<<< HEAD
            aria-label="Patient account status"
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'blocked')}
          >
            <option value="all">All Patients ({patients.length})</option>
            <option value="active">Active ({activeCount})</option>
            <option value="blocked">Blocked ({blockedCount})</option>
          </select>
        </div>

        {loading ? (
          <p>Loading patients...</p>
        ) : filteredPatients.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No matching patients found.</p>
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
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((p) => {
                  const initials = p.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() || '')
                    .join('');
                  return (
                    <tr key={p.id}>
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
                          <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{p.name}</span>
                        </div>
                      </td>
                      <td>{p.email}</td>
                      <td style={{ fontVariantNumeric: 'tabular-nums' }}>{p.mobile}</td>
                      <td>
                        <span className={`${styles.pill} ${p.isActive ? styles.pillApproved : styles.pillRejected}`}>
                          {p.isActive ? 'Active' : 'Blocked'}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`${styles.btn} ${!p.isActive ? styles.btnPrimary : ''}`}
                          style={
                            p.isActive
                              ? {
                                  padding: '0.38rem 0.75rem',
                                  fontSize: '0.78rem',
                                  background: '#fef2f2',
                                  color: '#b91c1c',
                                  borderColor: '#fecaca',
                                }
                              : { padding: '0.38rem 0.75rem', fontSize: '0.78rem' }
                          }
                          onClick={() => toggleBlock(p.id, !p.isActive)}
                        >
                          {p.isActive ? 'Block Access' : 'Unblock'}
                        </button>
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

