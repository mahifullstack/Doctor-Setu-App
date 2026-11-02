'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './HowItWorksSection.module.css';

export const HowItWorksSection: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      badge: 'Simple, Transparent Healthcare',
      title: (
        <>
          How Doctor Setu <span>Works in 3 Steps</span>
        </>
      ),
      subtitle:
        'From finding verified doctors to scheduling 30-min doorstep lab tests, your healthcare is now zero-friction.',
      step1: {
        num: '01',
        icon: '🔍',
        title: 'Find Doctors or Diagnostic Labs',
        desc: 'Search verified specialist doctors by department or symptoms, or choose certified NABL pathology diagnostic labs near you.',
        highlights: ['100% Verified Credentials', 'Real Patient Reviews', 'Transparent Pricing'],
      },
      step2: {
        num: '02',
        icon: '📅',
        title: 'Choose Date & Preferred Slot',
        desc: 'Pick your preferred in-clinic consultation time slot or book a 30-minute doorstep sample pickup with zero waiting lines.',
        highlights: ['Instant Slot Confirmation', 'SMS & WhatsApp Reminder', 'No Hidden Charges'],
      },
      step3: {
        num: '03',
        icon: '🩺',
        title: 'Consult & Receive Care or Reports',
        desc: 'Visit the clinic with zero queue or have certified phlebotomists collect test samples at home and receive digital reports on WhatsApp.',
        highlights: ['Priority Clinic Entry', 'WhatsApp Digital Reports', 'Verified Medical Prescription'],
      },
    },
    hi: {
      badge: 'सरल व पारदर्शी स्वास्थ्य सेवा',
      title: (
        <>
          Doctor Setu <span>3 सरल चरणों में</span>
        </>
      ),
      subtitle:
        'सत्यापित डॉक्टर खोजने से लेकर 30 मिनट में घर बैठे लैब टेस्ट तक, अब स्वास्थ्य सेवा बिना किसी परेशानी के।',
      step1: {
        num: '01',
        icon: '🔍',
        title: 'डॉक्टर या लैब खोजें',
        desc: 'रोग या विभाग के अनुसार प्रमाणित विशेषज्ञ डॉक्टर खोजें, या अपने नजदीकी NABL मान्यता प्राप्त पैथोलॉजी लैब चुनें।',
        highlights: ['100% प्रमाणित योग्यता', 'मरीजों की सच्ची रेटिंग', 'पारदर्शी फीस'],
      },
      step2: {
        num: '02',
        icon: '📅',
        title: 'समय व स्लॉट चुनें',
        desc: 'क्लिनिक अपॉइंटमेंट या 30 मिनट के होम सैंपल कलेक्शन के लिए अपनी पसंद का समय चुनें। बिना कतार तुरंत बुकिंग।',
        highlights: ['तुरंत स्लॉट पुष्टि', 'व्हाट्सएप पर अलर्ट', 'कोई अतिरिक्त शुल्क नहीं'],
      },
      step3: {
        num: '03',
        icon: '🩺',
        title: 'उपचार व डिजिटल रिपोर्ट पाएं',
        desc: 'बिना लाइन क्लिनिक में परामर्श लें या घर बैठे सैंपल देकर उसी दिन व्हाट्सएप पर प्रमाणित डिजिटल रिपोर्ट प्राप्त करें।',
        highlights: ['प्राथमिकता क्लिनिक प्रवेश', 'व्हाट्सएप रिपोर्ट', 'प्रमाणित डिजिटल प्रिस्क्रिप्शन'],
      },
    },
    gu: {
      badge: 'સરળ & પારદર્શક હેલ્થકેર',
      title: (
        <>
          Doctor Setu <span>3 સરળ પગલાંમાં</span>
        </>
      ),
      subtitle:
        'પ્રમાણિત ડૉક્ટર શોધવાથી લઈને 30 મિનિટમાં ઘરબેઠા લેબ ટેસ્ટ સુધી, આરોગ્ય સેવા હવે સંપૂર્ણપણે સરળ.',
      step1: {
        num: '01',
        icon: '🔍',
        title: 'ડૉક્ટર અથવા લેબ પસંદ કરો',
        desc: 'તમારા રોગ કે વિભાગ મુજબ પ્રમાણિત નિષ્ણાત ડૉક્ટર શોધો અથવા નજીકની NABL પ્રમાણિત લેબ પસંદ કરો.',
        highlights: ['100% પ્રમાણિત ડિગ્રી', 'દર્દીઓની સાચી સમીક્ષાઓ', 'ચોક્કસ ફી'],
      },
      step2: {
        num: '02',
        icon: '📅',
        title: 'તારીખ અને સ્લોટ બુક કરો',
        desc: 'ક્લિનિક મુલાકાત માટે અથવા 30 મિનિટમાં ઘરબેઠા સેમ્પલ કલેક્શન માટે મનપસંદ સમય સ્લોટ પસંદ કરો.',
        highlights: ['તરત જ સ્લોટ કન્ફર્મેશન', 'WhatsApp પર રીમાઇન્ડર', 'કોઈ છુપો ચાર્જ નહીં'],
      },
      step3: {
        num: '03',
        icon: '🩺',
        title: 'પરામર્શ અને ડિજિટલ રિપોર્ટ મેળવો',
        desc: 'લાઈનમાં ઊભા રહ્યા વિના ક્લિનિકમાં સારવાર મેળવો અથવા ઘરે બેઠા ટેસ્ટ કરાવી WhatsApp પર રિપોર્ટ મેળવો.',
        highlights: ['પ્રાથમિકતા ક્લિનિક પ્રવેશ', 'WhatsApp ડિજિટલ રિપોર્ટ', 'પ્રમાણિત પ્રિસ્ક્રિપ્શન'],
      },
    },
  }[language];

  return (
    <section className={styles.howItWorksSection} id="how-it-works">
      <div className={styles.ambientBackdropGlow}></div>

      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span>⚡</span>
            <span>{content.badge}</span>
          </div>
          <h2 className={styles.sectionTitle}>{content.title}</h2>
          <p className={styles.sectionSubtitle}>{content.subtitle}</p>
        </div>

        <div className={styles.stepsGrid}>
          <div className={styles.timelineTrack}></div>

          {/* Step 1 */}
          <div className={styles.stepCard}>
            <div className={styles.stepTopBar}>
              <div className={styles.stepNumberPill}>{content.step1.num}</div>
              <div className={styles.stepIconWrap}>{content.step1.icon}</div>
            </div>
            <h3 className={styles.stepTitle}>{content.step1.title}</h3>
            <p className={styles.stepDesc}>{content.step1.desc}</p>
            <div className={styles.stepHighlights}>
              {content.step1.highlights.map((h, i) => (
                <div key={i} className={styles.highlightItem}>
                  <span className={styles.checkDot}>✓</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div className={styles.stepCard}>
            <div className={styles.stepTopBar}>
              <div className={styles.stepNumberPill}>{content.step2.num}</div>
              <div className={styles.stepIconWrap}>{content.step2.icon}</div>
            </div>
            <h3 className={styles.stepTitle}>{content.step2.title}</h3>
            <p className={styles.stepDesc}>{content.step2.desc}</p>
            <div className={styles.stepHighlights}>
              {content.step2.highlights.map((h, i) => (
                <div key={i} className={styles.highlightItem}>
                  <span className={styles.checkDot}>✓</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className={styles.stepCard}>
            <div className={styles.stepTopBar}>
              <div className={styles.stepNumberPill}>{content.step3.num}</div>
              <div className={styles.stepIconWrap}>{content.step3.icon}</div>
            </div>
            <h3 className={styles.stepTitle}>{content.step3.title}</h3>
            <p className={styles.stepDesc}>{content.step3.desc}</p>
            <div className={styles.stepHighlights}>
              {content.step3.highlights.map((h, i) => (
                <div key={i} className={styles.highlightItem}>
                  <span className={styles.checkDot}>✓</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
