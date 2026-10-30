'use client';

import React from 'react';
import { Speciality } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './home.module.css';

interface SpecialitiesSectionProps {
  specialities: Speciality[];
  onSelectSpecialty?: (slug: string) => void;
}

export const SpecialitiesSection: React.FC<SpecialitiesSectionProps> = ({
  specialities,
  onSelectSpecialty,
}) => {
  const { language } = useLanguage();
  const t = translations[language].specialities;

  return (
    <section className="section" id="specialities">
      <div className="container">
        <div className="section-title-wrap">
          <span className="badge-tag">{t.badge}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-desc">{t.subtitle}</p>
        </div>

        <div className={styles.specialitiesGrid}>
          {specialities.map((item) => (
            <div
              key={item.id}
              className={styles.specialtyCard}
              onClick={() => onSelectSpecialty && onSelectSpecialty(item.slug)}
            >
              <div className={styles.specialtyIconWrap}>{item.icon}</div>
              <h3 className={styles.specialtyTitle}>{item.title}</h3>
              <p className={styles.specialtyCount}>{item.description}</p>
              <span
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--primary)',
                  fontWeight: 700,
                  marginTop: '0.75rem',
                }}
              >
                {item.doctorsCount}+ {t.verifiedDoctorsText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
