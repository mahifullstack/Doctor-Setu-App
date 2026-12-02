'use client';

import { useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface RxRow {
  id: string;
  doctorName: string;
  diagnosis: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
}

export default function PatientPrescriptionsPage() {
  const [rows, setRows] = useState<RxRow[]>([]);

  useEffect(() => {
    fetch('/api/patient/prescriptions')
      .then((res) => res.json())
      .then((json: { success: boolean; data: RxRow[] | null }) => {
        if (json.success && json.data) setRows(json.data);
      });
  }, []);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Prescriptions</h1>
      </div>
      <div className={styles.card}>
        {rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No prescriptions issued yet.</p>
        ) : (
          rows.map((r) => (
            <div key={r.id} style={{ padding: '0.9rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{r.doctorName}</strong> — Diagnosis: {r.diagnosis}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {r.medicines.map((m) => `${m.name} (${m.dosage} for ${m.duration})`).join(' | ')}
                </div>
                {r.notes && <div style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>Notes: {r.notes}</div>}
              </div>
              <button type="button" className={styles.btn} onClick={() => window.print()}>
                Print / Save PDF
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

