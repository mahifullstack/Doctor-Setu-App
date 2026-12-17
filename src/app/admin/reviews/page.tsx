'use client';

import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ReviewRow {
  id: string;
  patientName: string;
  providerSlug: string;
  rating: number;
  comment: string;
  isApproved: boolean;
}

export default function AdminReviewsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [reviews, setReviews] = useState<ReviewRow[]>([]);

  const load = async () => {
    const res = await fetch('/api/admin/reviews');
    const json = (await res.json()) as { success: boolean; data: ReviewRow[] | null };
    if (json.success && json.data) setReviews(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleApprove = async (id: string, isApproved: boolean) => {
<<<<<<< HEAD
    const res = await fetch('/api/admin/reviews', {
=======
    await fetch('/api/admin/reviews', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isApproved }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast(isApproved ? 'Review approved.' : 'Review hidden.', 'success');
      load();
    } else {
      showToast(json.error || 'Failed to update review.', 'error');
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    const res = await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE' });
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Review deleted.', 'success');
      load();
    } else {
      showToast(json.error || 'Failed to delete review.', 'error');
    }
=======
    load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE' });
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Reviews Moderation</h1>
          <p className={styles.pageSubtitle}>Approve or delete patient reviews before they appear publicly.</p>
        </div>
      </div>

      <div className={styles.card}>
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No patient reviews submitted yet.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Reviews table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Provider</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.patientName}</td>
                    <td>{r.providerSlug}</td>
                    <td>{'★'.repeat(r.rating)}</td>
                    <td>{r.comment}</td>
                    <td>
                      <span className={`${styles.pill} ${r.isApproved ? styles.pillApproved : styles.pillPending}`}>
                        {r.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      <div className={styles.btnGroup}>
                        <button
                          type="button"
                          className={`${styles.btn} ${styles.btnPrimary}`}
                          onClick={() => toggleApprove(r.id, !r.isApproved)}
                        >
                          {r.isApproved ? 'Hide' : 'Approve'}
                        </button>
                        <button
                          type="button"
                          className={`${styles.btn} ${styles.btnDanger}`}
                          onClick={() => remove(r.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

