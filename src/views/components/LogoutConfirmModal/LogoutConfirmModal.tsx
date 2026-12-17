'use client';

import type React from 'react';
import { Dialog } from '@/views/components/Dialog/Dialog';
import styles from '@/views/panel/Panel.module.css';

interface LogoutConfirmModalProps {
  open: boolean;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const LogoutConfirmModal: React.FC<LogoutConfirmModalProps> = ({
  open,
  loading = false,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <Dialog titleId="logout-confirm-title" onDismiss={onCancel} dismissible={!loading}>
      <div className={styles.modalBox} style={{ maxWidth: '420px', padding: '1.5rem' }}>
        <h2 id="logout-confirm-title" className={styles.cardTitle} style={{ marginBottom: '0.4rem' }}>
          Confirm Logout
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
          Are you sure you want to log out of your account?
        </p>
        <div className={styles.btnGroup} style={{ justifyContent: 'flex-end', gap: '0.6rem' }}>
          <button
            type="button"
            className={styles.btn}
            disabled={loading}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnDanger}`}
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? 'Logging out...' : 'Yes, Logout'}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
