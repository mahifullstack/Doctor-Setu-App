'use client';

import { FormEvent, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';

export default function ProviderPasswordPage() {
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/provider/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
      showToast('Password updated successfully.', 'success');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      showToast(json.error || 'Failed to update password', 'error');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Change Password</h1>
      </div>
      <div className={styles.card} style={{ maxWidth: '460px' }}>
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
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

