'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface ReviewItem {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
}

export default function ProviderReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  useEffect(() => {
    fetch('/api/provider/reviews')
      .then((res) => res.json())
      .then((json: { success: boolean; data: ReviewItem[] | null }) => {
        if (json.success && json.data) setReviews(json.data);
      });
  }, []);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Patient Reviews</h1>
      </div>
      <div className={styles.card}>
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <strong>{r.patientName}</strong> — <span style={{ color: 'var(--accent-amber)' }}>{'★'.repeat(r.rating)}</span>
              <p style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

