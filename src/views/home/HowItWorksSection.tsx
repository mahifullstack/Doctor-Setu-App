'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './home.module.css';

export const HowItWorksSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].howItWorks;

  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-title-wrap">
          <span className="badge-tag">{t.badge}</span>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-desc">{t.subtitle}</p>
        </div>

        <div className={styles.howItWorksGrid}>
          <div className={styles.stepCard}>
            <div className={styles.stepNumber}>1</div>
            <div className={styles.stepIcon}>🔍</div>
            <h3 className={styles.stepTitle}>{t.step1Title}</h3>
            <p className={styles.stepDesc}>{t.step1Desc}</p>
          </div>

          <div className={styles.stepCard}>
            <div className={styles.stepNumber}>2</div>
            <div className={styles.stepIcon}>📅</div>
            <h3 className={styles.stepTitle}>{t.step2Title}</h3>
            <p className={styles.stepDesc}>{t.step2Desc}</p>
          </div>

          <div className={styles.stepCard}>
            <div className={styles.stepNumber}>3</div>
            <div className={styles.stepIcon}>🩺</div>
            <h3 className={styles.stepTitle}>{t.step3Title}</h3>
            <p className={styles.stepDesc}>{t.step3Desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
