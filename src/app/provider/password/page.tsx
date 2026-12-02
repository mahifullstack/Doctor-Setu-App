'use client';

import { FormEvent, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

export default function ProviderPasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    const res = await fetch('/api/provider/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
      setMsg('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setErr(json.error || 'Failed to update password');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Change Password</h1>
      </div>
      <div className={styles.card} style={{ maxWidth: '460px' }}>
        {msg && <div style={{ color: 'var(--primary-green-dark)', fontWeight: 600, marginBottom: '0.75rem' }}>{msg}</div>}
        {err && <div style={{ color: '#b91c1c', fontWeight: 600, marginBottom: '0.75rem' }}>{err}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <input
            type="password"
            required
            className={styles.input}
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            type="password"
            required
            minLength={6}
            className={styles.input}
            placeholder="New Password (min 6 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

