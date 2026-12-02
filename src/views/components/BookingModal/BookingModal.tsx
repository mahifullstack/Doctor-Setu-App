'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Doctor } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './BookingModal.module.css';

interface BookingModalProps {
  doctor: Doctor | null;
  onClose: () => void;
}

interface AuthUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'admin' | 'provider' | 'patient';
}

export const BookingModal: React.FC<BookingModalProps> = ({ doctor, onClose }) => {
  const { language } = useLanguage();
  const t = translations[language].bookingModal;

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!doctor) return;
    let active = true;
    setAuthChecking(true);
    setErrorMsg(null);
    setSuccessMessage(null);

    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { success?: boolean; data?: { user?: AuthUser } } | null) => {
        if (!active) return;
        const user = json?.success && json.data?.user ? json.data.user : null;
        setAuthUser(user);
        if (user) {
          setPatientName((prev) => prev || user.name || '');
          setPhoneNumber((prev) => prev || user.mobile || '');
        }
        setAuthChecking(false);
      })
      .catch(() => {
        if (!active) return;
        setAuthUser(null);
        setAuthChecking(false);
      });

    return () => {
      active = false;
    };
  }, [doctor]);

  if (!doctor) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/public/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor.id,
          patientName,
          phoneNumber,
          appointmentDate: date,
          timeSlot,
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data: { bookingId: string; message: string } | null;
        error: string | null;
      };

      if (res.status === 401) {
        setAuthUser(null);
        setSubmitting(false);
        return;
      }

      if (!json.success || !json.data) {
        setErrorMsg(json.error || 'Could not book appointment');
        setSubmitting(false);
        return;
      }

      setSuccessMessage(`${json.data.message} (Booking ID: ${json.data.bookingId})`);
      setSubmitting(false);
    } catch {
      setErrorMsg('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className={styles.modalHeaderBanner}>
          <span className={styles.modalEyebrow}>Instant Clinic & Video Booking</span>
          <h3 className={styles.modalTitle}>{t.title}</h3>
          <div className={styles.doctorSummaryCard}>
            <div className={styles.doctorAvatarBadge} aria-hidden="true">
              {doctor.name.replace(/^Dr\.?\s*/i, '').slice(0, 2).toUpperCase()}
            </div>
            <div className={styles.doctorSummaryInfo}>
              <span className={styles.doctorSummaryName}>{doctor.name}</span>
              <span className={styles.doctorSummarySpec}>{doctor.specialty}</span>
            </div>
            <div className={styles.doctorFeeBadge}>
              <span className={styles.doctorFeeLabel}>Fee</span>
              <span className={styles.doctorFeeValue}>₹{doctor.clinicVisit?.fee || doctor.consultationFee}</span>
            </div>
          </div>
        </div>

        <div className={styles.modalBody}>
        {authChecking ? (
          <div style={{ textAlign: 'center', padding: '1.75rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Checking account...
          </div>
        ) : !authUser || authUser.role !== 'patient' ? (
          <div style={{ textAlign: 'center', padding: '0.75rem 0.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'var(--primary-green-light)',
                border: '1px solid var(--border-green)',
                color: 'var(--primary-green-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-hidden="true"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem' }}>
                Sign In to Book Appointment
              </h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                Please sign in or create a Patient account to book your consultation with {doctor.name} and track your appointments.
              </p>
            </div>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.35rem' }}>
              <Link href="/login?redirect=/" className={styles.modalSubmitBtn} style={{ textDecoration: 'none', marginTop: 0 }}>
                Sign In to Continue →
              </Link>
              <Link
                href="/register?redirect=/"
                style={{
                  width: '100%',
                  padding: '0.78rem 1.2rem',
                  borderRadius: '12px',
                  border: '1.5px solid #e2ece6',
                  background: '#fafcfb',
                  color: 'var(--primary-green-dark)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                New Patient? Create Account
              </Link>
            </div>
          </div>
        ) : successMessage ? (
          <div className={styles.successWrap}>
            <div className={styles.successAlert}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.successIcon} aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>{successMessage}</span>
            </div>
            <button
              type="button"
              className={styles.modalSuccessCloseBtn}
              onClick={onClose}
            >
              {t.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.bookingForm}>
            {errorMsg && (
              <div className={styles.errorAlert}>
                {errorMsg}
              </div>
            )}
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.patientNameLabel}</label>
              <input
                type="text"
                required
                className={styles.formInput}
                placeholder={t.patientNamePlaceholder}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>{t.phoneLabel}</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  pattern="[0-9]{10}"
                  className={styles.formInput}
                  placeholder={t.phonePlaceholder}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>{t.dateLabel}</label>
                <input
                  type="date"
                  required
                  className={styles.formInput}
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.timeSlotLabel}</label>
              <div className={styles.slotGrid}>
                {(
                  [
                    { key: 'morning', title: 'Morning', time: '10 AM – 1 PM' },
                    { key: 'afternoon', title: 'Afternoon', time: '2 PM – 5 PM' },
                    { key: 'evening', title: 'Evening', time: '5 PM – 8:30 PM' },
                  ] as const
                ).map((slot) => (
                  <button
                    key={slot.key}
                    type="button"
                    className={`${styles.slotCard} ${
                      timeSlot === slot.key ? styles.slotCardActive : ''
                    }`}
                    onClick={() => setTimeSlot(slot.key)}
                  >
                    <span className={styles.slotCardTitle}>{slot.title}</span>
                    <span className={styles.slotCardTime}>{slot.time}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className={styles.modalSubmitBtn}
              disabled={submitting}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <path d="m9 14 2 2 4-4" />
              </svg>
              <span>{submitting ? 'Booking...' : t.confirmBtn}</span>
            </button>
          </form>
        )}
        </div>
      </div>
    </div>
  );
};
