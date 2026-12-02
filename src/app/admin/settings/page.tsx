'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

const SETTING_KEYS = [
  { key: 'siteName', label: 'Site Name' },
  { key: 'contactPhone', label: 'Helpline Phone' },
  { key: 'contactEmail', label: 'Support Email' },
  { key: 'contactAddress', label: 'Address' },
  { key: 'contactHours', label: 'Operating Hours' },
  { key: 'heroRating', label: 'Hero Rating (e.g. 4.9/5)' },
  { key: 'heroReviewsCount', label: 'Hero Reviews Count (e.g. 18,500+)' },
];

export default function AdminSettingsPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/cms')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { settings: Record<string, string> } | null }) => {
        if (json.success && json.data?.settings) {
          setValues(json.data.settings);
        }
      });
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSavedMsg('');
    const res = await fetch('/api/admin/cms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'settings', items: values }),
    });
    const json = (await res.json()) as { success: boolean };
    if (json.success) setSavedMsg('Settings saved and homepage revalidated.');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Site Settings</h1>
          <p className={styles.pageSubtitle}>Configure footer contact details, site name, and hero stats.</p>
        </div>
      </div>

      {savedMsg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {savedMsg}
        </div>
      )}

      <div className={styles.card}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', maxWidth: '560px' }}>
          {SETTING_KEYS.map((item) => (
            <label key={item.key}>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.25rem' }}>{item.label}</div>
              <input
                className={styles.input}
                style={{ width: '100%' }}
                value={values[item.key] || ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [item.key]: e.target.value }))}
              />
            </label>
          ))}
          <div>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

