'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

export default function ProviderEarningsPage() {
  const [earnings, setEarnings] = useState(0);
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    fetch('/api/provider/overview')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { earnings: number; completedBookings: number } | null }) => {
        if (json.success && json.data) {
          setEarnings(json.data.earnings);
          setCompleted(json.data.completedBookings);
        }
      });
  }, []);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Earnings</h1>
          <p className={styles.pageSubtitle}>Revenue summary from completed & paid bookings.</p>
        </div>
      </div>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total Revenue</div>
          <div className={styles.statValue}>₹{earnings}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Completed Orders</div>
          <div className={styles.statValue}>{completed}</div>
        </div>
      </div>
    </div>
  );
}

