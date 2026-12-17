'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import type { SiteSettingsMap } from '@/lib/home-data';
import { UniversalSearch } from '@/views/components/UniversalSearch/UniversalSearch';
<<<<<<< HEAD
=======
import { HeroCursorSatellites } from './HeroCursorSatellites/HeroCursorSatellites';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onOpenBookingModal: () => void;
  settings?: SiteSettingsMap;
}

<<<<<<< HEAD
export function HeroSection({ onOpenBookingModal, settings }: HeroSectionProps) {
=======
export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBookingModal,
  settings,
}) => {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const { language } = useLanguage();
  const t = translations[language].hero;
  const verifiedLabel = {
    en: '100% Verified Doctors',
    hi: '100% सत्यापित डॉक्टर',
    gu: '100% પ્રમાણિત તબીબો',
  }[language];
  const defaultDoctorImage = '/images/doctor-male.jpg';
  const defaultSpecialistImage = '/images/doctor-female.jpg';
  const doctorImage = settings?.heroCard1Image || defaultDoctorImage;
  const specialistImage = settings?.heroCard2Image || defaultSpecialistImage;
  const captionLabels = {
    en: { family: 'Family', doctor: 'Doctor', specialist: 'Specialist' },
    hi: { family: 'परिवार', doctor: 'डॉक्टर', specialist: 'विशेषज्ञ' },
    gu: { family: 'પરિવાર', doctor: 'ડૉક્ટર', specialist: 'નિષ્ણાત' },
  }[language];
  const cards = [
    {
      area: styles.consult,
      image: settings?.heroCard3Image || '/images/live-consult.jpg',
      name: settings?.heroCard3Name?.trim() || captionLabels.family,
      alt: 'A family speaking with a doctor by video',
    },
    {
      area: styles.doctorOne,
      image: doctorImage,
      name: settings?.heroCard1Name?.trim() || (doctorImage === defaultDoctorImage ? 'Dr. Rohan Sharma' : captionLabels.doctor),
      alt: 'Doctor in a clinic',
    },
    {
      area: styles.doctorTwo,
      image: specialistImage,
      name: settings?.heroCard2Name?.trim() || (specialistImage === defaultSpecialistImage ? 'Dr. Anjali Sharma' : captionLabels.specialist),
      alt: 'Doctor at a consultation desk',
    },
  ];

  return (
    <section className={styles.heroSection} id="home">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{t.badge}</p>
          <h1 className={styles.heroTitle}>
            {t.titleLine1Part1} {t.titleLine1Part2}{' '}
            <span>{t.titleLine2} {t.titleLine3}</span>
          </h1>
          <p className={styles.heroSubtitle}>{t.subtitle}</p>
<<<<<<< HEAD
          <UniversalSearch />
          <div className={styles.heroActions}>
            <button type="button" className="btn-pill btn-green" onClick={onOpenBookingModal}>
              {t.ctaPrimary}<span aria-hidden="true">→</span>
            </button>
            <a href="#doctor-booking" className="btn-pill btn-pill-outline">
              {language === 'en' ? 'Find Specialists' : language === 'hi' ? 'विशेषज्ञ खोजें' : 'નિષ્ણાત તબીબો શોધો'}
            </a>
          </div>
          <p className={styles.socialProof}>
            <span aria-hidden="true">★★★★★</span>
            {settings?.heroRating && settings.heroReviewsCount && language === 'en'
              ? `${settings.heroRating} from ${settings.heroReviewsCount} patient reviews & verified hospital partners`
              : t.socialProof}
          </p>
=======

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
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        </div>
        <div className={styles.gallery}>
          {cards.map((card, index) => (
            <figure key={card.area} className={`${styles.photo} ${card.area}`}>
              {index === 0 && (
                <span className={styles.liveBadge}>
                  <span aria-hidden="true" /> LIVE
                </span>
              )}
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes={index === 0 ? '(max-width: 540px) 50vw, 275px' : '(max-width: 540px) 44vw, 235px'}
                preload={index === 0}
              />
              <figcaption>{card.name}</figcaption>
            </figure>
          ))}
          <div className={`${styles.featureBadge} ${styles.verifiedBadge}`}>
            <span aria-hidden="true">🛡️</span> {verifiedLabel}
          </div>
          <div className={`${styles.featureBadge} ${styles.pickupBadge}`}>
            <span aria-hidden="true">🧪</span> {t.cardLabTag}
          </div>
        </div>
      </div>
    </section>
  );
}
