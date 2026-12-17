<<<<<<< HEAD
import { NotificationsPanel } from '@/views/panel/NotificationsPanel';

export default function ProviderNotificationsPage() {
  return <NotificationsPanel endpoint="/api/provider/notifications" />;
}
=======
'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface NotifRow {
  id: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function ProviderNotificationsPage() {
  const [items, setItems] = useState<NotifRow[]>([]);

  const load = async () => {
    const res = await fetch('/api/provider/notifications');
    const json = (await res.json()) as { success: boolean; data: NotifRow[] | null };
    if (json.success && json.data) setItems(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await fetch('/api/provider/notifications', { method: 'PATCH' });
    load();
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Notifications</h1>
        </div>
        <button type="button" className={styles.btn} onClick={markAllRead}>
          Mark All Read
        </button>
      </div>
      <div className={styles.card}>
        {items.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No notifications yet.</p>
        ) : (
          items.map((n) => (
            <div key={n.id} style={{ padding: '0.7rem 0', borderBottom: '1px solid var(--border-light)', fontWeight: n.isRead ? 400 : 700 }}>
              {n.isRead ? '⚪' : '🟢'} {n.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
