'use client';

<<<<<<< HEAD
import { Dialog } from '@/views/components/Dialog/Dialog';

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
    <Dialog titleId="booking-title" onDismiss={onClose}>
      <div className={styles.modalBox}>
        <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className={styles.modalHeaderBanner}>
          <span className={styles.modalEyebrow}>Instant Clinic & Video Booking</span>
<<<<<<< HEAD
          <h3 id="booking-title" className={styles.modalTitle}>{t.title}</h3>
=======
          <h3 className={styles.modalTitle}>{t.title}</h3>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
        {successMessage ? (
          <div className={styles.successWrap}>
<<<<<<< HEAD
            <div className={styles.successAlert} role="status">
=======
            <div className={styles.successAlert}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
            {!authChecking && (!authUser || authUser.role !== 'patient') && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  flexWrap: 'wrap',
                  padding: '0.55rem 0.8rem',
                  borderRadius: '10px',
                  background: '#f4faf6',
                  border: '1px solid rgba(59, 130, 86, 0.18)',
                  fontSize: '0.76rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>Track bookings in your account:</span>
                <Link
                  href="/login?redirect=/"
                  style={{
                    color: 'var(--primary-green-dark)',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Sign In →
                </Link>
              </div>
            )}
            {errorMsg && (
<<<<<<< HEAD
              <div className={styles.errorAlert} role="alert">
=======
              <div className={styles.errorAlert}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                {errorMsg}
              </div>
            )}
            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="booking-name">{t.patientNameLabel}</label>
              <input id="booking-name"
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
<<<<<<< HEAD
                <label className={styles.formLabel} htmlFor="booking-phone">{t.phoneLabel}</label>
                <input id="booking-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
=======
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
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  required
                  pattern="[0-9]{10}"
                  className={styles.formInput}
<<<<<<< HEAD
                  placeholder={t.phonePlaceholder}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
=======
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                />
              </div>
            </div>

<<<<<<< HEAD
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="booking-date">{t.dateLabel}</label>
                <input id="booking-date"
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
              <span className={styles.formLabel} id="booking-slot-label">{t.timeSlotLabel}</span>
              <div className={styles.slotGrid} role="group" aria-labelledby="booking-slot-label">
=======
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.timeSlotLabel}</label>
              <div className={styles.slotGrid}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
                    aria-pressed={timeSlot === slot.key}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
    </Dialog>
  );
};
