'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './FeaturesMarquee.module.css';

type IconKind =
  | 'video'
  | 'shield'
  | 'lab'
  | 'lock'
  | 'chat'
  | 'hospital'
  | 'rx'
  | 'star'
  | 'check';

interface FeatureItem {
  icon: IconKind;
  enText: string;
  hiText: string;
<<<<<<< HEAD
  guText: string;
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
}

const marqueeFeatures: FeatureItem[] = [
  {
    icon: 'video',
    enText: '15-Min Instant Video Consultation',
    hiText: '15 मिनट में तुरंत वीडियो परामर्श',
<<<<<<< HEAD
    guText: '15 મિનિટમાં તાત્કાલિક વીડિયો પરામર્શ',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  },
  {
    icon: 'shield',
    enText: '500+ Verified Board-Certified Doctors',
    hiText: '500+ सत्यापित विशेषज्ञ डॉक्टर्स',
    guText: '500+ પ્રમાણિત નિષ્ણાત ડૉક્ટરો',
  },
  {
    icon: 'lab',
    enText: '30-Min Doorstep Lab Sample Pickup',
    hiText: '30 मिनट में घर बैठे लैब सैंपल पिकअप',
<<<<<<< HEAD
    guText: '30 મિનિટમાં ઘરેથી લેબ સેમ્પલ પિકઅપ',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  },
  {
    icon: 'lock',
    enText: '100% Secure & Encrypted Health Records',
    hiText: '100% सुरक्षित और गोपनीय मेडिकल रिकॉर्ड',
    guText: '100% સુરક્ષિત અને ગુપ્ત હેલ્થ રેકોર્ડ્સ',
  },
  {
    icon: 'chat',
    enText: '7-Days Free Doctor Follow-Up Chat',
    hiText: '7 दिनों तक डॉक्टर से निःशुल्क फॉलो-अप चैट',
    guText: '7 દિવસ સુધી ડૉક્ટર સાથે મફત ફોલો-અપ ચેટ',
  },
  {
    icon: 'hospital',
    enText: '120+ Top Accredited Hospital Partners',
    hiText: '120+ शीर्ष हॉस्पिटल और क्लीनिक नेटवर्क',
    guText: '120+ ટોચની હોસ્પિટલ અને ક્લિનિક નેટવર્ક',
  },
  {
    icon: 'rx',
    enText: 'Instant Digital Prescription via WhatsApp',
    hiText: 'व्हाट्सएप पर तुरंत डिजिटल प्रिस्क्रिप्शन',
    guText: 'વોટ્સએપ પર તાત્કાલિક ડિજિટલ પ્રિસ્ક્રિપ્શન',
  },
  {
    icon: 'star',
    enText: '4.9/5 Average Rating (25,000+ Patients)',
    hiText: '4.9/5 रेटिंग (25,000+ खुशहाल मरीज)',
    guText: '4.9/5 રેટિંગ (25,000+ ખુશ દર્દીઓ)',
  },
  {
    icon: 'check',
    enText: 'Zero Hidden Charges • Transparent Fees',
    hiText: 'पारदर्शी फीस • कोई छुपा हुआ चार्ज नहीं',
    guText: 'પારદર્શક ફી • કોઈ છુપો ચાર્જ નહીં',
  },
];

function FeatureSvg({ kind }: { kind: IconKind }) {
  const props = {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (kind) {
    case 'video':
      return (
        <svg {...props}>
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'lab':
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'hospital':
      return (
        <svg {...props}>
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
        </svg>
      );
    case 'rx':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
        </svg>
      );
    case 'star':
      return (
        <svg {...props}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case 'check':
    default:
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
  }
}

<<<<<<< HEAD
export function FeaturesMarquee() {
=======
export const FeaturesMarquee: React.FC = () => {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const { language } = useLanguage();
  const [paused, setPaused] = useState(false);
  const pauseLabel = {
    en: ['Pause feature slideshow', 'Play feature slideshow'],
    hi: ['सुविधाओं का स्लाइड शो रोकें', 'सुविधाओं का स्लाइड शो चलाएँ'],
    gu: ['સુવિધાઓનો સ્લાઇડશો થોભાવો', 'સુવિધાઓનો સ્લાઇડશો ચલાવો'],
  }[language][paused ? 1 : 0];

  const features = marqueeFeatures.map((item) => (
    <li key={item.icon} className={styles.feature}>
      <span className={styles.featureIcon} aria-hidden="true">
        <FeatureSvg kind={item.icon} />
      </span>
      <span>{language === 'gu' ? item.guText : language === 'hi' ? item.hiText : item.enText}</span>
    </li>
  ));

  return (
<<<<<<< HEAD
    <div className={styles.bar}>
      <div className={styles.viewport}>
        <div className={`${styles.track} ${paused ? styles.paused : ''}`}>
          <ul className={styles.featureList} aria-label="Platform features">
            {features}
          </ul>
          <ul className={`${styles.featureList} ${styles.duplicate}`} aria-hidden="true">
            {features}
          </ul>
=======
    <div className={styles.marqueeWrapper} aria-label="Key Platform Features">
      <div className={styles.marqueeMaskLeft}></div>
      <div className={styles.marqueeMaskRight}></div>

      <div className={styles.marqueeTrack}>
        {/* Track 1 */}
        <div className={styles.marqueeGroup}>
          {marqueeFeatures.map((item, index) => (
            <div key={`feat-1-${index}`} className={styles.featurePill}>
              <span className={styles.featureIcon}>
                <FeatureSvg kind={item.icon} />
              </span>
              <span>{language === 'en' ? item.enText : item.hiText}</span>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for infinite seamless loop) */}
        <div className={styles.marqueeGroup} aria-hidden="true">
          {marqueeFeatures.map((item, index) => (
            <div key={`feat-2-${index}`} className={styles.featurePill}>
              <span className={styles.featureIcon}>
                <FeatureSvg kind={item.icon} />
              </span>
              <span>{language === 'en' ? item.enText : item.hiText}</span>
            </div>
          ))}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        </div>
      </div>
      <button
        type="button"
        className={styles.motionButton}
        aria-label={pauseLabel}
        onClick={() => setPaused(!paused)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M5 3v10l8-5z" /> : <path d="M4 3h2.5v10H4zm5.5 0H12v10H9.5z" />}
        </svg>
      </button>
    </div>
  );
}
