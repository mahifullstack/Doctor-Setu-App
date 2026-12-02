'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Doctor } from '@/models';
import styles from '@/views/panel/Panel.module.css';

export default function PatientFindDoctorPage() {
  const [q, setQ] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/public/doctors?q=${encodeURIComponent(q)}&limit=12`)
        .then((res) => res.json())
        .then((json: { success: boolean; data: { doctors: Doctor[] } | null }) => {
          if (json.success && json.data) setDoctors(json.data.doctors);
          setLoading(false);
        });
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Find a Verified Doctor</h1>
      </div>

      <div className={styles.card}>
        <input
          className={styles.input}
          style={{ width: '100%', maxWidth: '480px', marginBottom: '1rem' }}
          placeholder="Search by doctor name, speciality, clinic, or symptom..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        {loading ? (
          <p>Searching...</p>
        ) : doctors.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No doctors found.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {doctors.map((d) => (
              <div key={d.id} style={{ border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{d.name}</div>
                <div style={{ fontSize: '0.86rem', color: 'var(--primary-green-dark)', fontWeight: 600 }}>{d.specialty}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{d.hospital} • {d.city}</div>
                <div style={{ fontSize: '0.84rem', marginTop: '0.4rem' }}>Next Slot: <strong>{d.nextSlotTime}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <strong>₹{d.consultationFee}</strong>
                  <Link href={`/patient/book?doctorId=${d.id}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

