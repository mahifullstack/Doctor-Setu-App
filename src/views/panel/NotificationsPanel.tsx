'use client';

import { useCallback, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';

interface NotifItem {
  id: string;
  message: string;
  isRead: boolean;
  createdAt?: string;
}

export function NotificationsPanel({ endpoint }: { endpoint: string }) {
  const { showToast } = useToast();
  const [items, setItems] = useState<NotifItem[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch(endpoint);
    const json = (await res.json()) as { success: boolean; data: NotifItem[] | null };
    if (json.success && json.data) setItems(json.data);
  }, [endpoint]);

  useEffect(() => {
    let active = true;
    fetch(endpoint)
      .then((r) => r.json())
      .then((json: { success: boolean; data: NotifItem[] | null }) => {
        if (active && json.success && json.data) setItems(json.data);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);

  const markAllRead = async () => {
    const res = await fetch(endpoint, { method: 'PATCH' });
    if (res.ok) {
      showToast('All notifications marked as read.', 'success');
      await load();
    } else {
      showToast('Failed to mark notifications.', 'error');
    }
  };

  const toggleRead = async (item: NotifItem) => {
    const nextRead = !item.isRead;
    setUpdatingId(item.id);
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, isRead: nextRead } : x)));
    try {
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, isRead: nextRead }),
      });
      if (!res.ok) {
        showToast('Failed to update notification.', 'error');
        await load();
      } else {
        showToast(nextRead ? 'Notification marked as read.' : 'Notification marked as unread.', 'success');
      }
    } catch {
      showToast('Failed to update notification.', 'error');
      await load();
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Notifications</h1>
        <button type="button" className={styles.btn} onClick={markAllRead}>
          Mark All Read
        </button>
      </div>
      <div className={styles.card}>
        {items.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No notifications yet.</p>
        ) : (
          items.map((n) => (
            <label
              key={n.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.7rem 0',
                borderBottom: '1px solid var(--border-light)',
                fontWeight: n.isRead ? 400 : 700,
                cursor: updatingId === n.id ? 'wait' : 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={n.isRead}
                disabled={updatingId === n.id}
                onChange={() => toggleRead(n)}
                aria-label={`Mark notification as ${n.isRead ? 'unread' : 'read'}`}
                style={{ width: '16px', height: '16px', accentColor: 'var(--primary-green)', cursor: 'pointer', flexShrink: 0 }}
              />
              <span>
                {n.isRead ? '⚪' : '🟢'} {n.message}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  );
}
