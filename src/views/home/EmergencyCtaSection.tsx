'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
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
          <ScrollReveal variant="left" className={styles.leftContent}>
            <div className={styles.liveBadge}>
              <span className={styles.livePulseDot} />
              <span>{t.badge}</span>
            </div>

            <h2 className={styles.bannerTitle}>{t.title}</h2>
            <p className={styles.bannerSubtitle}>{t.subtitle}</p>

            <div className={styles.actionButtons}>
              {/* Emergency Hotline Button */}
              <a
                href="tel:18002007388"
                className={styles.btnEmergency}
                title="Call 24/7 Toll-Free Emergency Helpline"
                aria-label="Call 24/7 Emergency Helpline"
              >
                <span className={styles.phoneIconWrap} aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>
                  {t.callBtn}: {t.callNumber}
                </span>
              </a>

              {/* Browse Specialists button linking to #doctor-booking */}
              <a href="#doctor-booking" className={styles.btnSpecialists}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </svg>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{t.pickupTimeTag}</span>
              </div>
              <div className={styles.statItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>{t.ambulanceAssistTag}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side: Doorstep Lab Sample Pickup Card */}
          <ScrollReveal variant="right" delayMs={120} className={styles.rightCardWrap}>
            <div className={styles.labServiceCard}>
              <div className={styles.cardTopRow}>
                <div className={styles.labBadgeIcon} aria-hidden="true">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 3h6" />
                    <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                  </svg>
                </div>
                <span className={styles.pickupBadge}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>30 Mins Guaranteed</span>
                </span>
              </div>

              <h3 className={styles.cardTitle}>{t.labCardTitle}</h3>
              <p className={styles.cardDesc}>{t.labCardDesc}</p>

              <div className={styles.labFeaturesList}>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 3h6" />
                      <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                    </svg>
                  </span>
                  <span>Blood Sugar, CBC, Lipid &amp; Full Body Profile</span>
                </div>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </span>
                  <span>Certified NABL Phlebotomist at Your Home</span>
                </div>
                <div className={styles.labFeatureItem}>
                  <span className={styles.labFeatureIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                  </span>
                  <span>Fast Digital Reports on WhatsApp</span>
                </div>
              </div>

              <button
                type="button"
                className={styles.btnBookLab}
                onClick={onOpenBookingModal}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <path d="m9 14 2 2 4-4" />
                </svg>
                <span>{t.labCardBtn}</span>
                <span>→</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
