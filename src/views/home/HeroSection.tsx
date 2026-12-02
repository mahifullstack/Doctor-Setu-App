'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import type { SiteSettingsMap } from '@/lib/home-data';
import { UniversalSearch } from '@/views/components/UniversalSearch/UniversalSearch';
import { HeroCursorSatellites } from './HeroCursorSatellites/HeroCursorSatellites';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onOpenBookingModal: () => void;
  settings?: SiteSettingsMap;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBookingModal,
  settings,
}) => {
  const { language } = useLanguage();
  const t = translations[language].hero;

  // Ref for interactive train trail cursor tracking inside Hero section
  const heroSectionRef = useRef<HTMLElement>(null);
  // Ref for visual collage to exclude cursor image animation over the doctor images
  const visualWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <section className={styles.heroSection} ref={heroSectionRef} id="home">
      {/* Interactive Cursor Train Trail (excluded over doctor collage images) */}
      <HeroCursorSatellites heroRef={heroSectionRef} excludeRef={visualWrapperRef} />

      <div className={styles.ambientGlow1}></div>
      <div className={styles.ambientGlow2}></div>

      <div className={`container ${styles.heroGrid}`}>
        {/* Left Side: Editorial Typography & CTAs */}
        <div className={styles.heroContent}>
          {/* Top Pill Tag with Avatar */}
          <div className={styles.pillBadgeTag}>
            <Image
              src="/images/doctor-female.jpg"
              alt="Doctor Avatar"
              width={26}
              height={26}
              className={styles.badgeAvatarThumb}
            />
            <span className={styles.badgePulseDot}></span>
            <span>{t.badge}</span>
          </div>

          {/* Headline inspired directly by the reference screenshot */}
          <h1 className={styles.heroTitle}>
            <div className={styles.heroTitleLine1}>
              <span>{t.titleLine1Part1}</span>
              <span className={styles.inlineMediaPill}>
                <Image
                  src="/images/doctor-male.jpg"
                  alt="Doctor"
                  width={82}
                  height={50}
                  priority
                />
              </span>
              <span>{t.titleLine1Part2}</span>
            </div>
            <div className={styles.heroTitleLine2}>{t.titleLine2}</div>
            <div className={styles.heroTitleItalic}>{t.titleLine3}</div>
          </h1>

          {/* Subtitle */}
          <p className={styles.heroSubtitle}>{t.subtitle}</p>

          {/* Integrated Universal Search Bar */}
          <div data-no-trail="true" style={{ width: '100%' }}>
            <UniversalSearch />
          </div>

          {/* Action CTAs */}
          <div className={styles.heroCtaGroup} data-no-trail="true">
            <button
              type="button"
              className="btn-pill btn-green"
              style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}
              onClick={onOpenBookingModal}
            >
              <span>{t.ctaPrimary}</span>
              <span style={{ fontSize: '1.15rem' }}>→</span>
            </button>

            <a
              href="#doctor-booking"
              className="btn-pill btn-pill-outline"
              style={{ padding: '0.85rem 1.6rem' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green-dark)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span>
                {language === 'en'
                  ? 'Find Specialists'
                  : language === 'hi'
                  ? 'विशेषज्ञ खोजें'
                  : 'નિષ્ણાત તબીબો શોધો'}
              </span>
            </a>
          </div>

          {/* Social Proof */}
          <div className={styles.socialProofText}>
            <span className={styles.starRating}>★★★★★</span>
            <span>
              {settings?.heroRating && settings?.heroReviewsCount && language === 'en'
                ? `${settings.heroRating} from ${settings.heroReviewsCount} patient reviews & verified hospital partners`
                : t.socialProof}
            </span>
          </div>
        </div>

        {/* Right Side: Multi-Card Collage Gallery from Reference */}
        <div className={styles.heroVisualWrapper} ref={visualWrapperRef}>
          {/* Card 1: Top Left Doctor (Dr. Rohan) */}
          <div className={`${styles.collageCard} ${styles.cardDocLeft}`}>
            <Image
              src="/images/doctor-male.jpg"
              alt="Dr. Rohan Sharma - Senior Cardiologist"
              fill
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 220px"
              priority
            />
            <div className={`${styles.cardBottomPill} ${styles.pillSlate}`}>
              {t.cardDoc1Tag}
            </div>
          </div>

          {/* Card 2: Top Right Doctor (Dr. Anjali) */}
          <div className={`${styles.collageCard} ${styles.cardDocRight}`}>
            <Image
              src="/images/doctor-female.jpg"
              alt="Dr. Anjali Sharma - Pediatrician"
              fill
              sizes="(max-width: 640px) 155px, (max-width: 1024px) 210px, 225px"
              priority
            />
            <div className={`${styles.cardBottomPill} ${styles.pillDoctorGreen}`}>
              {t.cardDoc2Tag}
            </div>
          </div>

          {/* Card 3: Center Elevated Card with Live Video Tele-Consult */}
          <div className={`${styles.collageCard} ${styles.cardLiveCenter}`}>
            <div className={styles.liveBadgeTop}>
              <span className={styles.liveIndicatorDot}></span>
              <span>LIVE</span>
            </div>
            <Image
              src="/images/live-consult.jpg"
              alt="Live Tele-consultation with patient"
              fill
              sizes="(max-width: 640px) 190px, (max-width: 1024px) 240px, 260px"
              priority
            />
            <div className={`${styles.cardBottomPill} ${styles.pillTeal}`}>
              {t.cardLiveTag}
            </div>
          </div>

          {/* Floating Feature Chip 1: Doorstep Lab pickup */}
          <div className={styles.floatingFeatureChip1}>
            <span style={{ fontSize: '1.1rem' }}>🧪</span>
            <span>{t.cardLabTag}</span>
          </div>

          {/* Floating Feature Chip 2: Verified specialists */}
          <div className={styles.floatingFeatureChip2}>
            <span style={{ fontSize: '1.1rem' }}>🛡️</span>
            <span>
              {language === 'en'
                ? '100% Verified Doctors'
                : language === 'hi'
                ? '100% सत्यापित डॉक्टर'
                : '100% પ્રમાણિત તબીબો'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
