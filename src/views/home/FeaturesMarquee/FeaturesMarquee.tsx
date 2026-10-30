'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './FeaturesMarquee.module.css';

interface FeatureItem {
  icon: string;
  enText: string;
  hiText: string;
  highlight?: boolean;
}

const marqueeFeatures: FeatureItem[] = [
  {
    icon: '⚡',
    enText: '15-Min Instant Video Consultation',
    hiText: '15 मिनट में तुरंत वीडियो परामर्श',
    highlight: true,
  },
  {
    icon: '🩺',
    enText: '500+ Verified Board-Certified Doctors',
    hiText: '500+ सत्यापित विशेषज्ञ डॉक्टर्स',
  },
  {
    icon: '🧪',
    enText: '30-Min Doorstep Lab Sample Pickup',
    hiText: '30 मिनट में घर बैठे लैब सैंपल पिकअप',
    highlight: true,
  },
  {
    icon: '🔒',
    enText: '100% Secure & Encrypted Health Records',
    hiText: '100% सुरक्षित और गोपनीय मेडिकल रिकॉर्ड',
  },
  {
    icon: '💬',
    enText: '7-Days Free Doctor Follow-Up Chat',
    hiText: '7 दिनों तक डॉक्टर से निःशुल्क फॉलो-अप चैट',
  },
  {
    icon: '🏥',
    enText: '120+ Top Accredited Hospital Partners',
    hiText: '120+ शीर्ष हॉस्पिटल और क्लीनिक नेटवर्क',
  },
  {
    icon: '💊',
    enText: 'Instant Digital Prescription via WhatsApp',
    hiText: 'व्हाट्सएप पर तुरंत डिजिटल प्रिस्क्रिप्शन',
  },
  {
    icon: '⭐',
    enText: '4.9/5 Average Rating (25,000+ Patients)',
    hiText: '4.9/5 रेटिंग (25,000+ खुशहाल मरीज)',
  },
  {
    icon: '🌿',
    enText: 'Zero Hidden Charges • Transparent Consultation Fees',
    hiText: 'पारदर्शी फीस • कोई छुपा हुआ चार्ज नहीं',
  },
];

export const FeaturesMarquee: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className={styles.marqueeWrapper} aria-label="Key Platform Features">
      <div className={styles.marqueeMaskLeft}></div>
      <div className={styles.marqueeMaskRight}></div>

      <div className={styles.marqueeTrack}>
        {/* Track 1 */}
        <div className={styles.marqueeGroup}>
          {marqueeFeatures.map((item, index) => (
            <div key={`feat-1-${index}`} className={styles.featurePill}>
              <span className={styles.pulseDot}></span>
              <span className={styles.featureIcon}>{item.icon}</span>
              <span>{language === 'en' ? item.enText : item.hiText}</span>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for infinite seamless loop) */}
        <div className={styles.marqueeGroup} aria-hidden="true">
          {marqueeFeatures.map((item, index) => (
            <div key={`feat-2-${index}`} className={styles.featurePill}>
              <span className={styles.pulseDot}></span>
              <span className={styles.featureIcon}>{item.icon}</span>
              <span>{language === 'en' ? item.enText : item.hiText}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
