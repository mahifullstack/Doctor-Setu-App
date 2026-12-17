'use client';

import { FormEvent, useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ApptOption {
  id: string;
  bookingId: string;
  patientName: string;
  date: string;
}

interface PrescriptionRow {
  id: string;
  patientName: string;
  diagnosis: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
}

export default function ProviderPrescriptionsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [appointments, setAppointments] = useState<ApptOption[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRow[]>([]);
  const [appointmentId, setAppointmentId] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('1-0-1 After Food');
  const [duration, setDuration] = useState('5 Days');
  const [notes, setNotes] = useState('');
  const [forbidden, setForbidden] = useState(false);
<<<<<<< HEAD
=======
  const [msg, setMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const load = async () => {
    const [aRes, pRes] = await Promise.all([
      fetch('/api/provider/appointments'),
      fetch('/api/provider/prescriptions'),
    ]);
    if (aRes.status === 403 || pRes.status === 403) {
      setForbidden(true);
      return;
    }
    const aJson = (await aRes.json()) as { success: boolean; data: ApptOption[] | null };
    const pJson = (await pRes.json()) as { success: boolean; data: PrescriptionRow[] | null };
    if (aJson.success && aJson.data) {
      setAppointments(aJson.data);
      if (aJson.data.length > 0 && !appointmentId) setAppointmentId(aJson.data[0].id);
    }
    if (pJson.success && pJson.data) setPrescriptions(pJson.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
<<<<<<< HEAD
=======
    setMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch('/api/provider/prescriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appointmentId,
        diagnosis,
        medicines: [{ name: medName, dosage, duration }],
        notes,
      }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
<<<<<<< HEAD
      showToast('Prescription saved & patient notified.', 'success');
=======
      setMsg('Prescription saved & patient notified.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      setDiagnosis('');
      setMedName('');
      setNotes('');
      load();
    } else {
<<<<<<< HEAD
      showToast(json.error || 'Failed to save prescription', 'error');
=======
      setMsg(json.error || 'Failed to save prescription');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    }
  };

  if (forbidden) {
    return <div className={styles.card}>403 Forbidden: Doctor access only.</div>;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Write Prescription</h1>
          <p className={styles.pageSubtitle}>Save digital prescriptions and print as PDF.</p>
        </div>
      </div>

<<<<<<< HEAD
      <div className={styles.card}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '600px' }}>
          <label className={styles.field}>
            <span>Patient appointment</span>
            <select className={styles.select} value={appointmentId} onChange={(e) => setAppointmentId(e.target.value)} required>
              {appointments.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.bookingId} — {a.patientName} ({a.date})
                </option>
              ))}
              {!appointments.length && <option value="">No eligible appointments</option>}
            </select>
          </label>
          <label className={styles.field}>
            <span>Diagnosis</span>
            <input className={styles.input} placeholder="Diagnosis" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required />
          </label>
          <div className={styles.formTriple}>
            <label className={styles.field}>
              <span>Medicine name</span>
              <input className={styles.input} placeholder="Medicine Name" value={medName} onChange={(e) => setMedName(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Dosage</span>
              <input className={styles.input} placeholder="Dosage" value={dosage} onChange={(e) => setDosage(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Duration</span>
              <input className={styles.input} placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} required />
            </label>
          </div>
          <label className={styles.field}>
            <span>Doctor advice or notes</span>
            <textarea className={styles.textarea} placeholder="Doctor Advice / Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
=======
      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.card}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '600px' }}>
          <select className={styles.select} value={appointmentId} onChange={(e) => setAppointmentId(e.target.value)} required>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.bookingId} — {a.patientName} ({a.date})
              </option>
            ))}
          </select>
          <input className={styles.input} placeholder="Diagnosis" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem' }}>
            <input className={styles.input} placeholder="Medicine Name" value={medName} onChange={(e) => setMedName(e.target.value)} required />
            <input className={styles.input} placeholder="Dosage" value={dosage} onChange={(e) => setDosage(e.target.value)} required />
            <input className={styles.input} placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} required />
          </div>
          <textarea className={styles.textarea} placeholder="Doctor Advice / Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <div>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={!appointmentId}>
              Save Prescription
            </button>
          </div>
        </form>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Issued Prescriptions</h2>
        {prescriptions.map((p) => (
          <div key={p.id} style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{p.patientName}</strong> — {p.diagnosis}
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {p.medicines.map((m) => `${m.name} (${m.dosage}, ${m.duration})`).join(', ')}
              </div>
            </div>
            <button type="button" className={styles.btn} onClick={() => window.print()}>
              Print / Save PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

