'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './HowItWorksSection.module.css';

export const HowItWorksSection: React.FC = () => {
  const { language } = useLanguage();
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [autoStep, setAutoStep] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      const rafId = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(rafId);
    }
    // Keep observer connected so auto-highlight runs whenever section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
          if (entry.isIntersecting) {
            setAutoStep(0);
          }
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle luminous highlight across Step 01 -> 02 -> 03 while section is visible
  useEffect(() => {
    if (!isVisible || hoveredStep !== null) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setAutoStep((prev) => (prev + 1) % 3);
    }, 800);

    return () => window.clearInterval(timer);
  }, [isVisible, hoveredStep]);

  const activeStep = hoveredStep !== null ? hoveredStep : isVisible ? autoStep : null;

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
        title: 'Find a Doctor or Lab',
        desc: 'Search verified specialists by department or pick an NABL-certified diagnostic lab near you.',
        highlights: ['100% Verified Profiles', 'Transparent Fees'],
      },
      step2: {
        num: '02',
        icon: '📅',
        title: 'Pick Date & Time Slot',
        desc: 'Choose your clinic visit slot or schedule a 30-min home sample pickup with zero waiting.',
        highlights: ['Instant Confirmation', 'No Hidden Charges'],
      },
      step3: {
        num: '03',
        icon: '🩺',
        title: 'Consult & Get Reports',
        desc: 'Visit with priority entry or get tested at home and receive digital reports directly.',
        highlights: ['Zero Queue Entry', 'Digital Reports & Rx'],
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

  const renderStepIcon = (stepKey: 'step1' | 'step2' | 'step3') => {
    switch (stepKey) {
      case 'step1':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        );
      case 'step2':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        );
      case 'step3':
        return (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        );
    }
  };

  return (
    <section className={styles.howItWorksSection} id="how-it-works">
      <div className={styles.ambientBackdropGlow}></div>

      <div className="container">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span>{content.badge}</span>
          </div>
          <h2 className={styles.sectionTitle}>{content.title}</h2>
          <p className={styles.sectionSubtitle}>{content.subtitle}</p>
        </div>

        <div
          ref={gridRef}
          className={`${styles.stepsGrid} ${isVisible ? styles.stepsVisible : ''}`}
        >
          {(['step1', 'step2', 'step3'] as const).map((key, idx) => {
            const step = content[key];
            const isStepActive = activeStep === idx;
            const isConnectorActive = activeStep !== null && activeStep === idx;
            return (
              <React.Fragment key={key}>
                <div
                  className={`${styles.stepCard} ${
                    idx === 1 ? styles.stepCardSecond : idx === 2 ? styles.stepCardThird : ''
                  } ${isStepActive ? styles.stepCardActive : ''}`}
                  onMouseEnter={() => {
                    setHoveredStep(idx);
                    setAutoStep(idx);
                  }}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => {
                    setHoveredStep(idx);
                    setAutoStep(idx);
                  }}
                  onBlur={() => setHoveredStep(null)}
                >
                  <span className={styles.cardLightGlow} aria-hidden="true" />
                  <span
                    key={isStepActive ? `sweep-${idx}-on` : `sweep-${idx}-off`}
                    className={styles.cardLightSweep}
                    aria-hidden="true"
                  />
                  <div className={styles.stepTopBar}>
                    <div className={styles.stepNumberPill}>STEP {step.num}</div>
                    <div className={styles.stepIconWrap}>{renderStepIcon(key)}</div>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                  <div className={styles.stepHighlights}>
                    {step.highlights.map((h, i) => (
                      <div key={i} className={styles.highlightItem}>
                        <span className={styles.checkDot} aria-hidden="true">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {idx < 2 && (
                  <div
                    className={`${styles.jointConnector} ${isConnectorActive ? styles.jointConnectorActive : ''
                      } ${idx === 1 ? styles.jointConnectorSecond : ''}`}
                    aria-hidden="true"
                  >
                    <span className={styles.jointLineTrack}>
                      <span className={styles.jointLineFill} />
                      <span className={styles.jointFlowPulse} />
                    </span>
                    <span className={styles.jointNode}>
                      <svg
                        className={styles.jointChevron}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
