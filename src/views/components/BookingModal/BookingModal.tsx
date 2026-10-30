'use client';

import React, { useState } from 'react';
import { Doctor } from '@/models';
import { AppointmentController } from '@/controllers/appointmentController';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './BookingModal.module.css';

interface BookingModalProps {
  doctor: Doctor | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ doctor, onClose }) => {
  const { language } = useLanguage();
  const t = translations[language].bookingModal;

  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!doctor) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Call MVC Controller to process appointment request
    const confirmation = AppointmentController.createAppointment(
      {
        doctorId: doctor.id,
        doctorName: doctor.name,
        patientName,
        phoneNumber,
        appointmentDate: date,
        timeSlot,
      },
      language
    );

    setSuccessMessage(`${confirmation.message} (Booking ID: ${confirmation.bookingId})`);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close modal">
          &times;
        </button>

        <h3 className={styles.modalTitle}>{t.title}</h3>
        <p className={styles.modalDoctorInfo}>
          {t.doctorPrefix} <strong style={{ color: 'var(--primary-green-dark)' }}>{doctor.name}</strong> ({doctor.specialty})
        </p>

        {successMessage ? (
          <div>
            <div className={styles.successAlert}>✅ {successMessage}</div>
            <button
              type="button"
              className={styles.modalSuccessCloseBtn}
              onClick={onClose}
            >
              {t.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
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

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.phoneLabel}</label>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                className={styles.formInput}
                placeholder={t.phonePlaceholder}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>{t.dateLabel}</label>
                <input
                  type="date"
                  required
                  className={styles.formInput}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>{t.timeSlotLabel}</label>
                <select
                  className={styles.formSelect}
                  value={timeSlot}
                  onChange={(e) =>
                    setTimeSlot(e.target.value as 'morning' | 'afternoon' | 'evening')
                  }
                >
                  <option value="morning">{t.slots.morning}</option>
                  <option value="afternoon">{t.slots.afternoon}</option>
                  <option value="evening">{t.slots.evening}</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className={styles.modalSubmitBtn}
            >
              <span>🩺</span>
              <span>{t.confirmBtn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
