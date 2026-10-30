'use client';

import React from 'react';
import { Doctor } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './home.module.css';

interface TopDoctorsSectionProps {
  doctors: Doctor[];
  onBookDoctor: (doctor: Doctor) => void;
}

export const TopDoctorsSection: React.FC<TopDoctorsSectionProps> = ({ doctors, onBookDoctor }) => {
  const { language } = useLanguage();
  const t = translations[language].doctorsSection;

  return (
    <section className="section" id="doctors" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="section-title-wrap">
          <span className="badge-tag">{t.badge}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-desc">{t.subtitle}</p>
        </div>

        {doctors.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem',
              background: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              No doctors found matching your criteria.
            </p>
          </div>
        ) : (
          <div className={styles.doctorsGrid}>
            {doctors.map((doctor) => (
              <div key={doctor.id} className={styles.doctorCard}>
                <div className={styles.doctorCardHeader}>
                  <div className={styles.doctorImgWrap}>
                    {doctor.avatarIcon}
                    {doctor.availableToday && (
                      <span className={styles.availBadge} title="Available Today"></span>
                    )}
                  </div>
                  <div className={styles.doctorHeaderDetails}>
                    <h3>{doctor.name}</h3>
                    <p className={styles.doctorSpecialty}>{doctor.specialty}</p>
                    <p className={styles.doctorHospital}>🏥 {doctor.hospital}</p>
                  </div>
                </div>

                <div className={styles.doctorCardBody}>
                  <div className={styles.doctorMetaGrid}>
                    <div className={styles.metaCol}>
                      <span className={styles.metaLabel}>{t.experienceText}</span>
                      <span className={styles.metaVal}>{doctor.experienceYears}+ Yrs</span>
                    </div>
                    <div className={styles.metaCol}>
                      <span className={styles.metaLabel}>{t.ratingText}</span>
                      <span className={styles.metaVal}>
                        ⭐ {doctor.rating} ({doctor.reviewsCount}+)
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.82rem',
                      color: doctor.availableToday ? 'var(--secondary)' : 'var(--text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    <span>🕒 {t.availableSlot}</span>
                    <span>{doctor.nextSlotTime}</span>
                  </div>
                </div>

                <div className={styles.doctorCardFooter}>
                  <div className={styles.feeWrap}>
                    <span className={styles.feeLabel}>{t.feeLabel}</span>
                    <span className={styles.feeAmount}>₹ {doctor.consultationFee}</span>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => onBookDoctor(doctor)}
                  >
                    {t.bookBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
