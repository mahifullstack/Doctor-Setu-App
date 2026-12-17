<<<<<<< HEAD
import { NotificationsPanel } from '@/views/panel/NotificationsPanel';

export default function PatientNotificationsPage() {
  return <NotificationsPanel endpoint="/api/patient/notifications" />;
}
=======
'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface NotifItem {
  id: string;
  message: string;
  isRead: boolean;
}

export default function PatientNotificationsPage() {
  const [items, setItems] = useState<NotifItem[]>([]);

  const load = async () => {
    const res = await fetch('/api/patient/notifications');
    const json = (await res.json()) as { success: boolean; data: NotifItem[] | null };
    if (json.success && json.data) setItems(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await fetch('/api/patient/notifications', { method: 'PATCH' });
    load();
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Notifications</h1>
        <button type="button" className={styles.btn} onClick={markAllRead}>Mark All Read</button>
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
