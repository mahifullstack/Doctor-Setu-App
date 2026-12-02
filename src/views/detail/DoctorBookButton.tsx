'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Doctor } from '@/models';
import { BookingModal } from '@/views/components/BookingModal/BookingModal';

export function DoctorBookButton({ doctor }: { doctor: Doctor }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleBookClick = async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/auth/me');
      if (!res.ok) {
        router.push(`/login?redirect=${encodeURIComponent(`/doctors/${doctor.slug || doctor.id}`)}`);
        return;
      }
      const json = (await res.json()) as {
        success: boolean;
        data: { user: { role: string } } | null;
      };
      if (json.success && json.data?.user?.role === 'patient') {
        router.push(`/patient/book?doctorId=${doctor.id}`);
        return;
      }
      setOpen(true);
    } catch {
      router.push(`/login?redirect=${encodeURIComponent(`/doctors/${doctor.slug || doctor.id}`)}`);
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <button
        type="button"
        disabled={checking}
        onClick={handleBookClick}
        style={{
          padding: '0.85rem 1.75rem',
          borderRadius: '9999px',
          border: 'none',
          background: 'linear-gradient(135deg, var(--primary-green), var(--secondary-teal))',
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.96rem',
          cursor: 'pointer',
        }}
      >
        {checking ? 'Checking...' : 'Book Appointment →'}
      </button>

      {open && <BookingModal doctor={doctor} onClose={() => setOpen(false)} />}
    </>
  );
}
