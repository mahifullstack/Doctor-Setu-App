'use client';

import { FormEvent, Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import type { Doctor } from '@/models';
import { SearchableSelect } from '@/views/components/SearchableSelect/SearchableSelect';
import styles from '@/views/panel/Panel.module.css';

function BookForm() {
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const preselectedId = searchParams.get('doctorId') || '';

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorId, setDoctorId] = useState(preselectedId);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    fetch('/api/public/doctors?limit=24')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { doctors: Doctor[] } | null }) => {
        if (json.success && json.data) {
          setDoctors(json.data.doctors);
          if (!doctorId && json.data.doctors.length > 0) {
            setDoctorId(json.data.doctors[0].id);
          }
        }
      });
  }, [doctorId]);

  useEffect(() => {
    if (!doctorId || !date) return;
    setLoadingSlots(true);
    fetch(`/api/patient/slots?doctorId=${doctorId}&date=${date}`)
      .then((res) => res.json())
      .then((json: { success: boolean; data: { slots: string[] } | null }) => {
        if (json.success && json.data) {
          setSlots(json.data.slots);
          setSelectedSlot(json.data.slots[0] || '');
        }
        setLoadingSlots(false);
      });
  }, [doctorId, date]);

  const handleBook = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const res = await fetch('/api/patient/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doctorId, date, time: selectedSlot, notes }),
    });
    const json = (await res.json()) as {
      success: boolean;
      data: { bookingId: string; id: string; fees: number } | null;
      error: string | null;
    };

    if (!json.success || !json.data) {
      const msg = json.error || 'Could not book slot';
      setError(msg);
      showToast(msg, 'error');
      return;
    }

    const okMsg = `Appointment booked! Booking ID: ${json.data.bookingId}`;
    setSuccess(okMsg);
    showToast(okMsg, 'success');
    setTimeout(() => router.push('/patient/appointments'), 1200);
  };

  return (
    <div className={styles.card} style={{ maxWidth: '620px' }}>
      {error && <div role="alert" style={{ color: '#b91c1c', marginBottom: '0.75rem', fontWeight: 600 }}>{error}</div>}
      {success && <div role="status" style={{ color: 'var(--primary-green-dark)', marginBottom: '0.75rem', fontWeight: 700 }}>{success}</div>}

      <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.25rem' }}>Select Doctor</div>
          <SearchableSelect
            options={doctors.map((d) => ({
              value: d.id,
              label: `${d.name} (${d.specialty}) — ₹${d.consultationFee}`,
              searchText: `${d.name} ${d.specialty} ${d.city || ''}`,
            }))}
            value={doctorId}
            onChange={(val) => setDoctorId(val)}
            placeholder="Select a doctor"
            searchPlaceholder="Search doctor by name, specialty, or city..."
            emptyText="No doctors found."
          />
        </div>

        <label>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.25rem' }}>Select Date</div>
          <input type="date" className={styles.input} style={{ width: '100%' }} value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>

        <div>
          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>Available Slots</div>
          {loadingSlots ? (
            <p style={{ fontSize: '0.85rem' }}>Checking doctor schedule...</p>
          ) : slots.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: '#b45309' }}>No slots available for this date (leave or fully booked).</p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`${styles.btn} ${selectedSlot === s ? styles.btnPrimary : ''}`}
                  aria-pressed={selectedSlot === s}
                  onClick={() => setSelectedSlot(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <label className={styles.field}>
          <span>Symptoms or notes (optional)</span>
          <textarea className={styles.textarea} placeholder="Symptoms / Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>

        <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={!selectedSlot}>
          Confirm Appointment
        </button>
      </form>
    </div>
  );
}

export default function PatientBookPage() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Book Doctor Appointment</h1>
      </div>
      <Suspense fallback={<div className={styles.card} role="status">Loading...</div>}>
        <BookForm />
      </Suspense>
    </div>
  );
}

