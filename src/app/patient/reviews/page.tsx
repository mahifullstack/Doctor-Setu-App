'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface ProviderOpt {
  id: string;
  slug: string;
  type: string;
}

export default function PatientReviewsPage() {
  const [providers, setProviders] = useState<ProviderOpt[]>([]);
  const [providerId, setProviderId] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/patient/reviews')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { providers: ProviderOpt[] } | null }) => {
        if (json.success && json.data?.providers) {
          setProviders(json.data.providers);
          if (json.data.providers.length > 0) setProviderId(json.data.providers[0].id);
        }
      });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/patient/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerId, rating: Number(rating), comment }),
    });
    const json = (await res.json()) as { success: boolean };
    if (json.success) {
      setMsg('Thank you! Your review has been submitted for moderation.');
      setComment('');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Give Review</h1>
      </div>
      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}
      <div className={styles.card} style={{ maxWidth: '520px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <select className={styles.select} value={providerId} onChange={(e) => setProviderId(e.target.value)}>
            {providers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.slug} ({p.type})
              </option>
            ))}
          </select>
          <select className={styles.select} value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="5">★★★★★ (5)</option>
            <option value="4">★★★★ (4)</option>
            <option value="3">★★★ (3)</option>
            <option value="2">★★ (2)</option>
            <option value="1">★ (1)</option>
          </select>
          <textarea className={styles.textarea} placeholder="Share your experience..." value={comment} onChange={(e) => setComment(e.target.value)} required />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Submit Review</button>
        </form>
      </div>
    </div>
  );
}

