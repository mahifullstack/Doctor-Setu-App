'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import type { Doctor } from '@/models';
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

  const renderSystemIcon = (id: SystemId, size = 17) => {
    switch (id) {
      case 'cardio':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        );
      case 'pediatric':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
        );
      case 'ortho':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        );
      case 'derma':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        );
    }
  };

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
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span className={styles.badgePulseDot} aria-hidden="true" />
            <span>
              {language === 'en'
                ? '3D ANATOMICAL DIAGNOSTIC INTELLIGENCE'
                : language === 'hi'
<<<<<<< HEAD
                  ? '3D शारीरिक स्वास्थ्य एवं विशेषज्ञ डॉक्टर'
                  : '3D ઓર્ગન હેલ્થ અને નિષ્ણાત તબીબી સારવાર'}
=======
                ? '3D शारीरिक स्वास्थ्य एवं विशेषज्ञ डॉक्टर'
                : '3D ઓર્ગન હેલ્થ અને નિષ્ણાત તબીબી સારવાર'}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            </span>
          </div>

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

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Select an organ system to inspect live clinical biomarker meters, certified specialist doctors, and 30-min doorstep diagnostic tests.'
              : language === 'hi'
                ? 'शरीर के प्रमुख अंगों के अनुसार लाइव बायोमार्कर, सत्यापित डॉक्टर और 30 मिनट में घर बैठे लैब टेस्ट देखें।'
                : 'તમારા લક્ષણ અનુસાર અંગ પસંદ કરો અને લાઇવ બાયોમાર્કર મીટર્સ, વેરિફાઇડ ડૉક્ટર્સ અને 30-મિનિટ લેબ સેમ્પલ કલેક્શનની વિગતો જુઓ.'}
          </p>

          {/* System Tabs Selector */}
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
                  {renderSystemIcon(sysId, 17)}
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
        </div>

        {/* 3D Hologram Deck Grid */}
        <div className={styles.hologramDeckGrid}>
          {/* Left Column: 3D Doctor Perspective Card */}
          <div className={styles.doctor3dCardWrap}>
            <div className={styles.doctor3dCard}>
              <div className={styles.doctorImageFrame}>
                {/* 3D Scanning Line Animation */}
                <div className={styles.laserScannerLine} aria-hidden="true" />

                {/* Floating 3D Badges */}
                <div className={styles.floatingTopBadge}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
<<<<<<< HEAD
                  <span>{cardExperience}</span>
=======
                  <span>{currentSystem.experience}</span>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                </div>

                <div className={styles.floatingBottomBadge}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>
                    {language === 'en'
                      ? 'Slot in 15 Mins'
                      : language === 'hi'
                        ? '15 मिनट में स्લોट'
                        : '15 મિનિટમાં સ્લોટ'}
                  </span>
                </div>

                <Image
                  src={cardImage}
                  alt={cardDoctorName}
                  fill
                  className={styles.doctorPhoto}
                  sizes="(max-width: 768px) 100vw, 420px"
                  priority
                />
              </div>

              {/* Doctor Details */}
              <div className={styles.doctorInfoBlock}>
                <div className={styles.doctorName}>{cardDoctorName}</div>
                <div className={styles.doctorSpecialty}>{cardDoctorTitle}</div>
                <div className={styles.doctorHospitalMeta}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-4" />
<<<<<<< HEAD

                  </svg>
                  <span>{cardHospital}</span>
=======
        
                  </svg>
                  <span>{currentSystem.hospital}</span>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
                        ? `डॉक्टर के साथ तुरंत अपॉइंटमेंट लें`
                        : `ડૉક્ટર સાથે તાત્કાલિક સ્લોટ બુક કરો`}
                  </span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Telemetry & Visual Biomarker Cockpit */}
          <div className={styles.telemetryCockpitCard}>
            <div className={styles.cockpitHeader}>
              <div className={styles.systemTitleGroup}>
                <h3>
                  <span>
                    {language === 'en'
                      ? `${currentSystem.tabLabel} Biomarker Telemetry`
                      : language === 'hi'
                        ? `${currentSystem.tabLabelHi} बायोमार्कर डेटा`
                        : `${currentSystem.tabLabelGu} બાયોમાર્કર વિશ્લેષણ`}
                  </span>
                </h3>
                <p>
                  {language === 'en'
                    ? 'Continuous clinical parameter metrics calibrated by NABL standards.'
                    : language === 'hi'
                      ? 'NABL प्रमाणित मानकों द्वारा कैलिब्रेटेड क्लिनिकल पैरामीटर्स।'
                      : 'NABL પ્રમાણિત લેબ સ્ટાન્ડર્ડ અનુસાર ક્લિનિકલ પરિણામો.'}
                </p>
              </div>

              <div className={styles.hologramStatusBadge}>
                <span>●</span>
                <span>{currentSystem.rating}</span>
              </div>
            </div>

            {/* 3 Circular Animated SVG Biomarker Gauges */}
            <div className={styles.circularGaugesRow}>
              {currentSystem.gauges.map((gauge, idx) => {
                const radius = 38;
                const circumference = 2 * Math.PI * radius;
                const strokeDash = (gauge.pct / 100) * circumference;

                return (
                  <div key={idx} className={styles.gaugeCard}>
                    <div className={styles.gaugeSvgWrap}>
                      <svg
                        viewBox="0 0 95 95"
                        style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}
                      >
                        {/* Background Track */}
                        <circle
                          cx="47.5"
                          cy="47.5"
                          r={radius}
                          fill="transparent"
                          stroke="#e2e8f0"
                          strokeWidth="8"
                        />
                        {/* Active Progress */}
                        <circle
                          cx="47.5"
                          cy="47.5"
                          r={radius}
                          fill="transparent"
                          stroke={gauge.color}
                          strokeWidth="8"
                          strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
                          strokeLinecap="round"
                          style={{
                            transition: 'stroke-dasharray 1s ease',
                          }}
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
                    <div className={styles.gaugeStatus}>
                      {gauge.status}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Symptoms & Doorstep Diagnostic Tests */}
            <div className={styles.symptomChecksGrid}>
              {/* Box 1: Symptoms Covered */}
              <div className={styles.symptomBlock}>
                <div className={styles.symptomBlockTitle}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  <span>
                    {language === 'en'
                      ? 'Common Symptoms Treated'
                      : language === 'hi'
                        ? 'प्रमुख लक्षण जिनका इलाज होता है'
                        : 'તપાસવામાં આવતા મુખ્ય લક્ષણો'}
                  </span>
                </div>
                <div className={styles.symptomTagsList}>
                  {currentSystem.symptoms.map((sym, sIdx) => (
                    <span key={sIdx} className={styles.symptomTagItem}>
                      ✓ {sym}
                    </span>
                  ))}
                </div>
              </div>

              {/* Box 2: Doorstep Test Availability */}
              <div className={styles.doorstepDiagnosticCallout}>
                <div>
                  <div className={styles.doorstepTitle}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 3h6" />
                      <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                    </svg>
                    <span>
                      {language === 'en'
                        ? 'Doorstep Lab Test Available'
                        : language === 'hi'
                          ? 'घर बैठे लैब टेस्ट उपलब्ध'
                          : 'ઘરબેઠા લેબ ટેસ્ટ ઉપલબ્ધ'}
                    </span>
                  </div>
                  <div className={styles.doorstepDesc}>
                    {language === 'en'
                      ? currentSystem.doorstepTest
                      : language === 'hi'
                        ? currentSystem.doorstepTestHi
                        : currentSystem.doorstepTestGu}
                  </div>
                </div>

                <div className={styles.doorstepPickupPill} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>30 Mins Pickup Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

