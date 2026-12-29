'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import type { Doctor } from '@/models';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
import styles from './SymptomVisualizer3D.module.css';

type SystemId = 'cardio' | 'pediatric' | 'ortho' | 'derma';

interface SystemDetail {
  id: SystemId;
  tabLabel: string;
  tabLabelHi: string;
  tabLabelGu: string;
  tabIcon: string;
  doctorName: string;
  doctorTitle: string;
  doctorTitleHi: string;
  doctorTitleGu: string;
  experience: string;
  rating: string;
  hospital: string;
  image: string;
  gauges: {
    label: string;
    labelHi: string;
    labelGu: string;
    value: string;
    pct: number;
    color: string;
    status: string;
  }[];
  symptoms: string[];
  doorstepTest: string;
  doorstepTestHi: string;
  doorstepTestGu: string;
}

interface SymptomVisualizer3DProps {
  onSelectDoctor?: (doctorName: string) => void;
  featuredDoctor?: Doctor | null;
}

export const SymptomVisualizer3D: React.FC<SymptomVisualizer3DProps> = ({
  onSelectDoctor,
  featuredDoctor,
}) => {
  const { language } = useLanguage();
  const [activeSystem, setActiveSystem] = useState<SystemId>('cardio');
  const [isVisible, setIsVisible] = useState(false);
  const deckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = deckRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      const rafId = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const systemsData: Record<SystemId, SystemDetail> = {
    cardio: {
      id: 'cardio',
      tabLabel: 'Cardiovascular',
      tabLabelHi: 'हृदय रोग (Cardio)',
      tabLabelGu: 'હૃદય રોગ (Cardio)',
      tabIcon: '🫀',
      doctorName: 'Dr. Rohan Sharma',
      doctorTitle: 'Senior Interventional Cardiologist',
      doctorTitleHi: 'वरिष्ठ हृदय रोग विशेषज्ञ',
      doctorTitleGu: 'સિનિયર કાર્ડિયોલોજિસ્ટ',
      experience: '16+ Yrs Exp',
      rating: '4.9 ★ (520+ Reviews)',
      hospital: 'Apollo Hospitals & Heart Center, Ahmedabad',
      image: '/images/doctor-male.jpg',
      gauges: [
        {
          label: 'Ejection Fraction',
          labelHi: 'इजेक्शन अंश',
          labelGu: 'હૃદય પમ્પિંગ રેટ',
          value: '64%',
          pct: 64,
          color: '#10b981',
          status: 'Optimal Output',
        },
        {
          label: 'Pulse Rhythm',
          labelHi: 'पल्स रिदम',
          labelGu: 'હાર્ટબીટ રિધમ',
          value: '72 BPM',
          pct: 72,
          color: '#0ea5e9',
          status: 'Normal Sinus',
        },
        {
          label: 'Blood Pressure',
          labelHi: 'रक्तचाप सूचकांक',
          labelGu: 'બ્લડ પ્રેશર ઇન્ડેક્સ',
          value: '120/80',
          pct: 82,
          color: '#f59e0b',
          status: 'Balanced mmHg',
        },
      ],
      symptoms: ['Chest Discomfort', 'Shortness of Breath', 'Palpitations', 'High BP'],
      doorstepTest: 'Home ECG + Cardiac Troponin-I in 30 Mins',
      doorstepTestHi: '30 मिनट में घर बैठे ECG और कार्डियक ट्रोपोनिन टेस्ट',
      doorstepTestGu: '30 મિનિટમાં ઘરેબેઠા ECG અને ટ્રોપોનિન બ્લડ ટેસ્ટ',
    },
    pediatric: {
      id: 'pediatric',
      tabLabel: 'Pediatrics',
      tabLabelHi: 'बाल रोग (Pediatrics)',
      tabLabelGu: 'બાળરોગ (Pediatrics)',
      tabIcon: '👶',
      doctorName: 'Dr. Anjali Sharma',
      doctorTitle: 'Senior Pediatrician & Neonatologist',
      doctorTitleHi: 'वरिष्ठ बाल रोग एवं नवजात शिशु विशेषज्ञ',
      doctorTitleGu: 'બાળરોગ અને શિશુ નિષ્ણાત',
      experience: '11+ Yrs Exp',
      rating: '4.9 ★ (410+ Reviews)',
      hospital: 'Rainbow Children’s Clinic, Ahmedabad',
      image: '/images/doctor-female.jpg',
      gauges: [
        {
          label: 'Growth Percentile',
          labelHi: 'वृद्धि प्रतिशत',
          labelGu: 'વૃદ્ધિ દર ટકાવારી',
          value: '94%',
          pct: 94,
          color: '#10b981',
          status: 'Excellent Milestone',
        },
        {
          label: 'Immunity Index',
          labelHi: 'प्रतिरक्षा स्कोर',
          labelGu: 'રોગપ્રતિકારક શક્તિ',
          value: '98%',
          pct: 98,
          color: '#0ea5e9',
          status: 'Age-Appropriate',
        },
        {
          label: 'Vaccine Adherence',
          labelHi: 'टीकाकरण दर',
          labelGu: 'રસીકરણ શેડ્યૂલ',
          value: '100%',
          pct: 100,
          color: '#8b5cf6',
          status: 'Fully Protected',
        },
      ],
      symptoms: ['High Fever & Chills', 'Viral Cough', 'Infant Colic', 'Food Allergies'],
      doorstepTest: 'Pediatric CBC + Dengue/Malaria Rapid Panel in 30 Mins',
      doorstepTestHi: '30 मिनट में बाल रोग रक्त जांच और रैपिड मलेरिया पैनल',
      doorstepTestGu: '30 મિનિટમાં બાળરોગ બ્લડ કાઉન્ટ અને વાયરલ પેનલ',
    },
    ortho: {
      id: 'ortho',
      tabLabel: 'Orthopedics',
      tabLabelHi: 'हड्डी एवं जोड़ (Ortho)',
      tabLabelGu: 'હાડકા અને સાંધા (Ortho)',
      tabIcon: '🦴',
      doctorName: 'Dr. Rajesh Patel',
      doctorTitle: 'Chief Joint Replacement & Spine Surgeon',
      doctorTitleHi: 'मुख्य जोड़ प्रत्यारोपण एवं स्पाइन सर्जन',
      doctorTitleGu: 'મુખ્ય સાંધા અને કરોડરજ્જુ નિષ્ણાત',
      experience: '18+ Yrs Exp',
      rating: '4.8 ★ (380+ Reviews)',
      hospital: 'Sterling Orthopedic Institute, Ahmedabad',
      image: '/images/doctor-ortho.jpg',
      gauges: [
        {
          label: 'Bone Mineral (BMD)',
          labelHi: 'अस्थि घनत्व (T-Score)',
          labelGu: 'હાડકા ઘનતા સ્કોર',
          value: '-0.8',
          pct: 88,
          color: '#10b981',
          status: 'Normal Bone Density',
        },
        {
          label: 'Joint Mobility',
          labelHi: 'गतिशीलता स्कोर',
          labelGu: 'સાંધા હલનચલન સ્કોર',
          value: '92/100',
          pct: 92,
          color: '#0ea5e9',
          status: 'Active Flexibility',
        },
        {
          label: 'Spine Alignment',
          labelHi: 'रीढ़ की हड्डी स्वास्थ्य',
          labelGu: 'સ્પાઇન પોસ્ચર',
          value: '95%',
          pct: 95,
          color: '#f59e0b',
          status: 'Postural Balance',
        },
      ],
      symptoms: ['Knee Osteoarthritis', 'Lumbar Back Pain', 'Frozen Shoulder', 'Sports Injury'],
      doorstepTest: 'Calcium, Vitamin D3 & Uric Acid Profile in 30 Mins',
      doorstepTestHi: '30 मिनट में विटामिन डी3, कैल्शियम और यूरिक एसिड जांच',
      doorstepTestGu: '30 મિનિટમાં કેલ્શિયમ, વિટામિન ડી3 અને યુરિક એસિડ',
    },
    derma: {
      id: 'derma',
      tabLabel: 'Dermatology',
      tabLabelHi: 'त्वचा विज्ञान (Derma)',
      tabLabelGu: 'ચામડીના રોગ (Derma)',
      tabIcon: '✨',
      doctorName: 'Dr. Meera Dave',
      doctorTitle: 'Consultant Dermatologist & Trichologist',
      doctorTitleHi: 'कंसल्टेंट त्वचा एवं केश विशेषज्ञ',
      doctorTitleGu: 'ચામડી અને વાળના નિષ્ણાત તબીબ',
      experience: '13+ Yrs Exp',
      rating: '4.9 ★ (460+ Reviews)',
      hospital: 'Epic Skin & Laser Center, Ahmedabad',
      image: '/images/doctor-derma.jpg',
      gauges: [
        {
          label: 'Skin Barrier Health',
          labelHi: 'त्वचा अवरोध स्वास्थ्य',
          labelGu: 'ત્વચા બેરિયર સ્કોર',
          value: '96%',
          pct: 96,
          color: '#10b981',
          status: 'Hydrated & Protected',
        },
        {
          label: 'Sebum Balance',
          labelHi: 'सीबम संतुलन',
          labelGu: 'તેલીય સ્તર નિયંત્રણ',
          value: '84%',
          pct: 84,
          color: '#0ea5e9',
          status: 'Non-Comedogenic',
        },
        {
          label: 'Follicular Density',
          labelHi: 'बाल घनत्व सूचकांक',
          labelGu: 'વાળ ઘનતા ઇન્ડેક્સ',
          value: '90%',
          pct: 90,
          color: '#8b5cf6',
          status: 'Healthy Growth',
        },
      ],
      symptoms: ['Cystic Acne', 'Acute Eczema / Psoriasis', 'Hair Fall & Alopecia', 'Fungal Infection'],
      doorstepTest: 'Allergy IgE Panel + Fungal Scraping Sample Pickup',
      doorstepTestHi: 'एलर्जी IgE पैनल और त्वचा नमूना पिकअप',
      doorstepTestGu: 'એલર્જી IgE ટેસ્ટ અને સેમ્પલ કલેક્શન',
    },
  };

  const currentSystem = systemsData[activeSystem];

  const cardDoctorName = featuredDoctor ? featuredDoctor.name : currentSystem.doctorName;
  const cardDoctorTitle = featuredDoctor
    ? featuredDoctor.specialty
    : language === 'en'
      ? currentSystem.doctorTitle
      : language === 'hi'
        ? currentSystem.doctorTitleHi
        : currentSystem.doctorTitleGu;
  const cardExperience = featuredDoctor
    ? `${featuredDoctor.experienceYears || 0}+ Yrs Exp`
    : currentSystem.experience;
  const cardHospital = featuredDoctor
    ? [featuredDoctor.hospital, featuredDoctor.city].filter(Boolean).join(', ')
    : currentSystem.hospital;
  const cardImage = featuredDoctor?.image || currentSystem.image;
  const cardFirstName = cardDoctorName.replace(/^Dr\.?\s+/i, '').split(' ')[0] || 'Doctor';

  return (
    <section className={styles.visualizer3dSection} id="3d-organ-diagnostics">
      <div className={styles.ambient3dGlow1} aria-hidden="true" />
      <div className={styles.ambient3dGlow2} aria-hidden="true" />

      <div className="container">
        {/* Section Header — reveals one by one */}
        <div className={styles.sectionHeader}>
          <ScrollReveal variant="up" delayMs={0}>
            <div className={styles.sectionBadge}>
              <span className={styles.badgePulseDot} aria-hidden="true" />
              <span>
                {language === 'en'
                  ? '3D ANATOMICAL DIAGNOSTIC INTELLIGENCE'
                  : language === 'hi'
                    ? '3D शारीरिक स्वास्थ्य एवं विशेषज्ञ डॉक्टर'
                    : '3D ઓર્ગન હેલ્થ અને નિષ્ણાત તબીબી સારવાર'}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delayMs={160}>
            <h2 className={styles.sectionTitle}>
              {language === 'en' ? (
                <>
                  Targeted Care for Every <span>Organ System in 3D</span>
                </>
              ) : language === 'hi' ? (
                <>
                  हर अंग के लिए विशेष <span>3D विशेषज्ञ देखभाल</span>
                </>
              ) : (
                <>
                  શરીરના દરેક અંગ માટે <span>3D વિઝ્યુઅલ કેર અને નિષ્ણાતો</span>
                </>
              )}
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="up" delayMs={320}>
            <p className={styles.sectionSubtitle}>
              {language === 'en'
                ? 'Select an organ system to inspect live clinical biomarker meters, certified specialist doctors, and 30-min doorstep diagnostic tests.'
                : language === 'hi'
                  ? 'शरीर के प्रमुख अंगों के अनुसार लाइव बायोमार्कर, सत्यापित डॉक्टर और 30 मिनट में घर बैठे लैब टेस्ट देखें।'
                  : 'તમારા લક્ષણ અનુસાર અંગ પસંદ કરો અને લાઇવ બાયોમાર્કર મીટર્સ, વેરિફાઇડ ડૉક્ટર્સ અને 30-મિનિટ લેબ સેમ્પલ કલેક્શનની વિગતો જુઓ.'}
            </p>
          </ScrollReveal>

          {/* System Tabs Selector */}
          <ScrollReveal variant="up" delayMs={480}>
            <div className={styles.systemTabsRow} role="tablist">
              {(Object.keys(systemsData) as SystemId[]).map((sysId) => {
                const item = systemsData[sysId];
                const isActive = activeSystem === sysId;
                return (
                  <button
                    key={sysId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.systemTabBtn} ${isActive ? styles.activeTab : ''}`}
                    onClick={() => setActiveSystem(sysId)}
                  >
                    <span>
                      {language === 'en'
                        ? item.tabLabel
                        : language === 'hi'
                          ? item.tabLabelHi
                          : item.tabLabelGu}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Stacked Clean Diagnostic Cards */}
        <div
          ref={deckRef}
          className={`${styles.stackedDeck} ${isVisible ? styles.deckVisible : ''}`}
        >
          {/* Card 1: Horizontal Doctor Profile Card */}
          <ScrollReveal key={`doc-${activeSystem}`} variant="up" delayMs={0}>
          <div className={styles.doctorRowCard}>
            <div className={styles.doctorAvatarWrap}>
              <div className={styles.doctorAvatarRing} aria-hidden="true" />
              <div className={styles.doctorImageFrame}>
                <Image
                  src={cardImage}
                  alt={cardDoctorName}
                  fill
                  className={styles.doctorPhoto}
                  sizes="140px"
                  priority
                />
              </div>
            </div>

            <div className={styles.doctorInfoBlock}>
              <div className={styles.doctorName}>{cardDoctorName}</div>
              <div className={styles.doctorSpecialty}>{cardDoctorTitle}</div>
              <div className={styles.doctorHospitalMeta}>{cardHospital}</div>

              <div className={styles.doctorBadgesRow}>
                <span className={styles.expBadgePill}>{cardExperience}</span>
                <span className={styles.slotBadgePill}>
                  {language === 'en'
                    ? 'Slot in 15 Mins'
                    : language === 'hi'
                      ? '15 मिनट में स्लॉट'
                      : '15 મિનિટમાં સ્લોટ'}
                </span>
              </div>
            </div>

            <div className={styles.doctorActionCol}>
              <div className={styles.ratingBadgePill}>
                <span>{currentSystem.rating}</span>
              </div>

              <button
                type="button"
                className={styles.bookSpecialistCta}
                onClick={() => onSelectDoctor?.(cardDoctorName)}
              >
                <span>
                  {language === 'en'
                    ? `Book Priority Slot with ${cardFirstName}`
                    : language === 'hi'
                      ? 'डॉक्टर के साथ तुरंत अपॉइंटमेंट लें'
                      : 'ડૉક્ટર સાથે તાત્કાલિક સ્લોટ બુક કરો'}
                </span>
                <span className={styles.ctaArrow}>→</span>
              </button>
            </div>
          </div>
          </ScrollReveal>

          {/* Card 2: Biomarker Telemetry & Info Panel */}
          <ScrollReveal key={`telemetry-${activeSystem}`} variant="up" delayMs={180}>
          <div className={styles.telemetryCockpitCard}>
            <div className={styles.cockpitHeader}>
              <div className={styles.systemTitleGroup}>
                <h3>
                  {language === 'en'
                    ? `${currentSystem.tabLabel} Biomarker Telemetry`
                    : language === 'hi'
                      ? `${currentSystem.tabLabelHi} बायोमार्कर डेटा`
                      : `${currentSystem.tabLabelGu} બાયોમાર્કર વિશ્લેષણ`}
                </h3>
                <p>
                  {language === 'en'
                    ? 'Continuous clinical parameter metrics calibrated by NABL standards.'
                    : language === 'hi'
                      ? 'NABL प्रमाणित मानकों द्वारा कैलिब्रेटेड क्लिनिकल पैरामीटर्स।'
                      : 'NABL પ્રમાણિત લેબ સ્ટાન્ડર્ડ અનુસાર ક્લિનિકલ પરિણામો.'}
                </p>
              </div>
            </div>

            {/* 3 Circular Animated SVG Biomarker Gauges */}
            <div className={styles.circularGaugesRow}>
              {currentSystem.gauges.map((gauge, idx) => {
                const radius = 38;
                const circumference = 2 * Math.PI * radius;
                const targetOffset = circumference * (1 - gauge.pct / 100);

                return (
                  <ScrollReveal key={gauge.label} variant="up" delayMs={idx * 260}>
                  <div
                    className={styles.gaugeCard}
                    style={
                      {
                        '--gauge-accent': gauge.color,
                        height: '100%',
                        animationDelay: `${idx * 260}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <div className={styles.gaugeSvgWrap}>
                      <svg viewBox="0 0 96 96" className={styles.gaugeSvg}>
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="transparent"
                          stroke="#e6ebef"
                          strokeWidth="7.5"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="transparent"
                          stroke={gauge.color}
                          strokeWidth="7.5"
                          strokeDasharray={circumference}
                          strokeDashoffset={isVisible ? targetOffset : circumference}
                          strokeLinecap="round"
                          className={styles.gaugeProgressRing}
                          style={
                            {
                              '--ring-circumference': `${circumference}`,
                              '--ring-offset': `${targetOffset}`,
                              animationDelay: `${140 + idx * 120}ms`,
                            } as React.CSSProperties
                          }
                        />
                      </svg>
                      <div className={styles.gaugeCenterValue}>{gauge.value}</div>
                    </div>

                    <div className={styles.gaugeLabel}>
                      {language === 'en'
                        ? gauge.label
                        : language === 'hi'
                          ? gauge.labelHi
                          : gauge.labelGu}
                    </div>
                    <div className={styles.gaugeStatus}>{gauge.status}</div>
                  </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Symptoms & Doorstep Diagnostic Tests — one by one */}
            <div className={styles.symptomChecksGrid}>
              {/* Box 1: Common Symptoms Treated */}
              <ScrollReveal variant="up" delayMs={0}>
              <div className={styles.symptomBlock} style={{ height: '100%' }}>
                <div className={styles.symptomBlockTitle}>
                  {language === 'en'
                    ? 'Common Symptoms Treated'
                    : language === 'hi'
                      ? 'प्रमुख लक्षण जिनका इलाज होता है'
                      : 'તપાસવામાં આવતા મુખ્ય લક્ષણો'}
                </div>
                <div className={styles.symptomTagsList}>
                  {currentSystem.symptoms.map((sym, sIdx) => (
                    <span
                      key={sym}
                      className={styles.symptomTagItem}
                      style={{ animationDelay: `${220 + sIdx * 60}ms` }}
                    >
                      ✓ {sym}
                    </span>
                  ))}
                </div>
              </div>
              </ScrollReveal>

              {/* Box 2: Doorstep Lab Test Available */}
              <ScrollReveal variant="up" delayMs={280}>
              <div className={styles.doorstepDiagnosticCallout} style={{ height: '100%' }}>
                <div className={styles.doorstepTitle}>
                  {language === 'en'
                    ? 'Doorstep Lab Test Available'
                    : language === 'hi'
                      ? 'घर बैठे लैब टेस्ट उपलब्ध'
                      : 'ઘરબેઠા લેબ ટેસ્ટ ઉપલબ્ધ'}
                </div>
                <div className={styles.doorstepDesc}>
                  {language === 'en'
                    ? currentSystem.doorstepTest
                    : language === 'hi'
                      ? currentSystem.doorstepTestHi
                      : currentSystem.doorstepTestGu}
                </div>
                <div className={styles.doorstepPickupLink}>
                  30 Mins Pickup Guaranteed
                </div>
              </div>
              </ScrollReveal>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

