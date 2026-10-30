'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './EmergencyCtaSection.module.css';

interface EmergencyCtaSectionProps {
  onOpenBookingModal?: () => void;
}

export const EmergencyCtaSection: React.FC<EmergencyCtaSectionProps> = ({
  onOpenBookingModal,
}) => {
  const { language } = useLanguage();
  const t = translations[language].emergency;

  return (
    <section className={styles.sectionWrap} id="emergency-support">
      <div className={styles.ambientGlow} />

      <div className="container">
        <div className={styles.bannerCard}>
          {/* Left Side: 24/7 Hotline & Emergency Doctor Triage */}
          <div className={styles.leftContent}>
            <div className={styles.liveBadge}>
              <span className={styles.livePulseDot} />
              <span>{t.badge}</span>
            </div>

            <h2 className={styles.bannerTitle}>{t.title}</h2>
            <p className={styles.bannerSubtitle}>{t.subtitle}</p>

            <div className={styles.actionButtons}>
              {/* Emergency Hotline Button with ringing animation */}
              <a
                href="tel:18002007388"
                className={styles.btnEmergency}
                title="Call 24/7 Toll-Free Emergency Helpline"
                aria-label="Call 24/7 Emergency Helpline"
              >
                <span className={styles.phoneIconWrap}>📞</span>
                <span>
                  {t.callBtn}: {t.callNumber}
                </span>
              </a>

              {/* Browse Specialists button linking to #doctor-booking */}
              <a href="#doctor-booking" className={styles.btnSpecialists}>
                <span>👨‍⚕️</span>
                <span>{t.viewDoctorsBtn}</span>
                <span className={styles.arrowSlide}>→</span>
              </a>
            </div>

            {/* Live Stats Strip */}
            <div className={styles.statsStrip}>
              <div className={styles.statItem}>
                <span className={styles.greenDot} />
                <span>{t.activeDoctorsTag}</span>
              </div>
              <div className={styles.statItem}>
                <span>⚡</span>
                <span>{t.pickupTimeTag}</span>
              </div>
              <div className={styles.statItem}>
                <span>🚑</span>
                <span>{t.ambulanceAssistTag}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Doorstep Lab Sample Pickup & Ambulance Assist Card */}
          <div className={styles.rightCardWrap}>
            <div className={styles.labServiceCard}>
              <div className={styles.cardTopRow}>
                <div className={styles.ambulanceFloat}>
                  <span>🚑</span>
                  <span className={styles.sirenLight} title="Active Siren Beacon" />
                </div>
                <span className={styles.pickupBadge}>⏱ 30 Mins Guaranteed</span>
              </div>

              <h3 className={styles.cardTitle}>{t.labCardTitle}</h3>
              <p className={styles.cardDesc}>{t.labCardDesc}</p>

              <div className={styles.labFeaturesList}>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon}>🧪</span>
                  <span>Blood Sugar, CBC, Lipid & Full Body Profile</span>
                </div>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon}>🏠</span>
                  <span>Certified NABL Phlebotomist at Your Home</span>
                </div>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon}>📱</span>
                  <span>Fast Digital Reports on WhatsApp</span>
                </div>
              </div>

              <button
                type="button"
                className={styles.btnBookLab}
                onClick={onOpenBookingModal}
              >
                <span>🧪</span>
                <span>{t.labCardBtn}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
