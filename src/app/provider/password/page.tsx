'use client';

import { FormEvent, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';

export default function ProviderPasswordPage() {
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
=======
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
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch('/api/provider/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
<<<<<<< HEAD
      showToast('Password updated successfully.', 'success');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      showToast(json.error || 'Failed to update password', 'error');
=======
      setMsg('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setErr(json.error || 'Failed to update password');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Change Password</h1>
      </div>
      <div className={styles.card} style={{ maxWidth: '460px' }}>
<<<<<<< HEAD
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <label className={styles.field}>
            <span>Current password</span>
            <input
              type="password" autoComplete="current-password"
              required
              className={styles.input}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>New password</span>
            <input
              type="password" autoComplete="new-password"
              required
              minLength={6}
              className={styles.input}
              placeholder="New Password (min 6 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </label>
=======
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
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

