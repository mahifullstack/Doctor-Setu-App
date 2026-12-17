'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { SearchableSelect } from '@/views/components/SearchableSelect/SearchableSelect';
import styles from '@/views/panel/Panel.module.css';

interface LabOption {
  id: string;
  name: string;
  city: string;
  homeCollection: boolean;
  tests: { id: string; name: string; price: number; sampleType: string; reportTime: string }[];
}

export default function PatientLabBookingPage() {
  const { showToast } = useToast();
  const [labs, setLabs] = useState<LabOption[]>([]);
  const [labId, setLabId] = useState('');
  const [testQuery, setTestQuery] = useState('');
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [collectionType, setCollectionType] = useState<'home' | 'visit'>('home');
  const [address, setAddress] = useState('');

  useEffect(() => {
    const requestedLabId = new URLSearchParams(window.location.search).get('labId');
    fetch('/api/patient/lab-bookings')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { labs: LabOption[] } | null }) => {
        if (json.success && json.data?.labs) {
          setLabs(json.data.labs);
          if (requestedLabId && json.data.labs.some((l) => l.id === requestedLabId)) {
            setLabId(requestedLabId);
          } else if (json.data.labs.length > 0) {
            setLabId(json.data.labs[0].id);
          }
        }
      });
  }, []);

  const currentLab = labs.find((l) => l.id === labId);
  const normalizedTestQuery = testQuery.trim().toLowerCase();
  const filteredTests = (currentLab?.tests || []).filter((t) => {
    if (!normalizedTestQuery) return true;
    return (
      t.name.toLowerCase().includes(normalizedTestQuery) ||
      t.sampleType.toLowerCase().includes(normalizedTestQuery)
    );
  });

  const toggleTest = (id: string) => {
    setSelectedTestIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBook = async (e: FormEvent) => {
    e.preventDefault();
    if (!labId) {
      showToast('Please select a laboratory.', 'error');
      return;
    }
    if (selectedTestIds.length === 0) {
      showToast('Please add details and select at least one test.', 'error');
      return;
    }
    if (!date) {
      showToast('Please select a booking date.', 'error');
      return;
    }
    if (collectionType === 'home' && !address.trim()) {
      showToast('Please add your pickup address.', 'error');
      return;
    }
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
      showToast(`Lab booking confirmed (${json.data.bookingId}) — Total ₹${json.data.totalAmount}`, 'success');
      setSelectedTestIds([]);
    } else {
      showToast(json.error || 'Booking failed', 'error');
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Lab Test Booking</h1>
      </div>

      <div className={styles.card} style={{ maxWidth: '640px' }}>
        <form onSubmit={handleBook} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.25rem' }}>Select Laboratory</div>
            <SearchableSelect
              options={labs.map((l) => ({
                value: l.id,
                label: `${l.name} (${l.city})`,
                searchText: `${l.name} ${l.city}`,
              }))}
              value={labId}
              onChange={(val) => {
                setLabId(val);
                setSelectedTestIds([]);
                setTestQuery('');
              }}
              placeholder="Select a laboratory"
              searchPlaceholder="Search laboratory by name or city..."
              emptyText="No laboratories found."
            />
          </div>

          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.4rem' }}>Select Tests</div>
            <input
              type="search"
              className={styles.input}
              placeholder="Search tests by name or sample type..."
              value={testQuery}
              onChange={(e) => setTestQuery(e.target.value)}
              style={{ width: '100%', marginBottom: '0.5rem' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '260px', overflowY: 'auto' }}>
              {filteredTests.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0.25rem 0' }}>
                  No tests match your search.
                </p>
              ) : (
                filteredTests.map((t) => (
                  <label key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.65rem', padding: '0.5rem 0.75rem', border: '1px solid var(--border-subtle)', borderRadius: '8px', cursor: 'pointer' }}>
                    <span>
                      <input
                        type="checkbox"
                        checked={selectedTestIds.includes(t.id)}
                        onChange={() => toggleTest(t.id)}
                      />{' '}
                      {t.name} ({t.sampleType})
                    </span>
                    <strong style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>₹{t.price}</strong>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className={styles.formPair}>
            <label className={styles.field}>
              <span>Preferred date</span>
              <input type="date" className={styles.input} value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Collection type</span>
              <select className={styles.select} value={collectionType} onChange={(e) => setCollectionType(e.target.value as 'home' | 'visit')}>
                <option value="home">Home Sample Collection</option>
                <option value="visit">Visit Lab Center</option>
              </select>
            </label>
          </div>

          {collectionType === 'home' && (
            <label className={styles.field}>
              <span>Pickup address</span>
              <input className={styles.input} value={address} onChange={(e) => setAddress(e.target.value)} required />
            </label>
          )}

          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            Confirm Lab Booking
          </button>
        </form>
      </div>
    </div>
  );
}

