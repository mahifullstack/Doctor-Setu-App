'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';

interface ProviderOpt {
  id: string;
  name?: string;
  slug: string;
  type: string;
}

export default function PatientReviewsPage() {
  const { showToast } = useToast();
  const [providers, setProviders] = useState<ProviderOpt[]>([]);
  const [providerId, setProviderId] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/patient/reviews')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { providers: ProviderOpt[] } | null }) => {
        if (!active) return;
        if (json.success && json.data?.providers) {
          setProviders(json.data.providers);
          if (json.data.providers.length > 0) setProviderId(json.data.providers[0].id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/patient/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerId, rating, comment }),
    });
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Thank you! Your review has been submitted for moderation.', 'success');
      setComment('');
    } else {
      showToast(json.error || 'Failed to submit review.', 'error');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Give Review</h1>
          <p className={styles.pageSubtitle}>
            Share feedback for doctors or labs after your appointment or lab test is completed.
          </p>
        </div>
      </div>
      <div className={styles.card} style={{ maxWidth: '520px' }}>
        {loading ? (
          <p>Loading eligible doctors &amp; labs...</p>
        ) : providers.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>
            You can submit a review only after a doctor appointment is marked completed or a lab test report is ready.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <select className={styles.select} value={providerId} onChange={(e) => setProviderId(e.target.value)} required>
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name || p.slug} ({p.type === 'lab' ? 'Lab' : 'Doctor'})
                </option>
              ))}
            </select>
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-main)' }}>
                Rating ({rating} / 5)
              </div>
              <div
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                onMouseLeave={() => setHoverRating(0)}
                role="radiogroup"
                aria-label="Rating"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onClick={() => setRating(star)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        padding: '0.15rem',
                        fontSize: '1.75rem',
                        lineHeight: 1,
                        color: active ? '#f59e0b' : '#cbd5e1',
                        transition: 'transform 0.12s ease, color 0.12s ease',
                        transform: active ? 'scale(1.06)' : 'scale(1)',
                      }}
                    >
                      ★
                    </button>
                  );
                })}
              </div>
            </div>
            <textarea className={styles.textarea} placeholder="Share your experience..." value={comment} onChange={(e) => setComment(e.target.value)} required />
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Submit Review</button>
          </form>
        )}
      </div>
    </div>
  );
}
