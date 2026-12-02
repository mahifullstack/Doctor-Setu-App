'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface LabOption {
  id: string;
  name: string;
  city: string;
  homeCollection: boolean;
  tests: { id: string; name: string; price: number; sampleType: string; reportTime: string }[];
}

export default function PatientLabBookingPage() {
  const [labs, setLabs] = useState<LabOption[]>([]);
  const [labId, setLabId] = useState('');
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [collectionType, setCollectionType] = useState<'home' | 'visit'>('home');
  const [address, setAddress] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/patient/lab-bookings')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { labs: LabOption[] } | null }) => {
        if (json.success && json.data?.labs) {
          setLabs(json.data.labs);
          if (json.data.labs.length > 0) setLabId(json.data.labs[0].id);
        }
      });
  }, []);

  const currentLab = labs.find((l) => l.id === labId);

  const toggleTest = (id: string) => {
    setSelectedTestIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBook = async (e: FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/patient/lab-bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ labId, testIds: selectedTestIds, date, collectionType, address }),
    });
    const json = (await res.json()) as {
      success: boolean;
      data: { bookingId: string; totalAmount: number } | null;
      error: string | null;
    };
    if (json.success && json.data) {
      setMsg(`Lab booking confirmed (${json.data.bookingId}) — Total ₹${json.data.totalAmount}`);
      setSelectedTestIds([]);
    } else {
      setMsg(json.error || 'Booking failed');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Lab Test Booking</h1>
      </div>

      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.card} style={{ maxWidth: '640px' }}>
        <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <select
            className={styles.select}
            value={labId}
            onChange={(e) => {
              setLabId(e.target.value);
              setSelectedTestIds([]);
            }}
          >
            {labs.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name} ({l.city})
              </option>
            ))}
          </select>

          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.4rem' }}>Select Tests</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {(currentLab?.tests || []).map((t) => (
                <label key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}>
                  <span>
                    <input
                      type="checkbox"
                      checked={selectedTestIds.includes(t.id)}
                      onChange={() => toggleTest(t.id)}
                    />{' '}
                    {t.name} ({t.sampleType})
                  </span>
                  <strong>₹{t.price}</strong>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <input type="date" className={styles.input} value={date} onChange={(e) => setDate(e.target.value)} required />
            <select className={styles.select} value={collectionType} onChange={(e) => setCollectionType(e.target.value as 'home' | 'visit')}>
              <option value="home">Home Sample Collection</option>
              <option value="visit">Visit Lab Center</option>
            </select>
          </div>

          {collectionType === 'home' && (
            <input className={styles.input} placeholder="Pickup Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
          )}

          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={selectedTestIds.length === 0}>
            Confirm Lab Booking
          </button>
        </form>
      </div>
    </div>
  );
}

