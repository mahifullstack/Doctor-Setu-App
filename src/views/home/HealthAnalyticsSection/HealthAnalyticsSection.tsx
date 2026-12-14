'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './HealthAnalyticsSection.module.css';

type TimeRange = '7d' | '30d' | '12m';

interface DatasetPoint {
  label: string;
  consultations: number;
  labTests: number;
}

interface HealthAnalyticsSectionProps {
  onBookDoctorSlot?: () => void;
  onBookLabTest?: () => void;
}

export const HealthAnalyticsSection: React.FC<HealthAnalyticsSectionProps> = ({
  onBookDoctorSlot,
  onBookLabTest,
}) => {
  const { language } = useLanguage();
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);
  const [selectedDeptIndex, setSelectedDeptIndex] = useState<number | null>(null);

  // Dynamic datasets depending on selected timeframe
  const datasetMap: Record<TimeRange, { points: DatasetPoint[]; maxVal: number }> = {
    '7d': {
      maxVal: 800,
      points: [
        { label: 'Mon', consultations: 380, labTests: 240 },
        { label: 'Tue', consultations: 460, labTests: 310 },
        { label: 'Wed', consultations: 520, labTests: 390 },
        { label: 'Thu', consultations: 490, labTests: 340 },
        { label: 'Fri', consultations: 620, labTests: 450 },
        { label: 'Sat', consultations: 710, labTests: 560 },
        { label: 'Sun', consultations: 680, labTests: 510 },
      ],
    },
    '30d': {
      maxVal: 2500,
      points: [
        { label: 'Week 1', consultations: 1250, labTests: 820 },
        { label: 'Week 2', consultations: 1680, labTests: 1100 },
        { label: 'Week 3', consultations: 2100, labTests: 1450 },
        { label: 'Week 4', consultations: 2450, labTests: 1720 },
      ],
    },
    '12m': {
      maxVal: 22000,
      points: [
        { label: 'Jan', consultations: 4800, labTests: 3200 },
        { label: 'Mar', consultations: 8100, labTests: 5600 },
        { label: 'May', consultations: 11400, labTests: 7900 },
        { label: 'Jul', consultations: 14900, labTests: 10200 },
        { label: 'Sep', consultations: 18200, labTests: 12800 },
        { label: 'Nov', consultations: 21500, labTests: 15400 },
      ],
    },
  };

  const currentData = datasetMap[timeRange];
  const chartWidth = 580;
  const chartHeight = 220;
  const paddingX = 40;
  const paddingY = 25;
  const availableWidth = chartWidth - paddingX * 2;
  const availableHeight = chartHeight - paddingY * 2;

  // Generate SVG curve coordinates
  const getCoordinates = (points: DatasetPoint[], key: 'consultations' | 'labTests') => {
    return points.map((p, idx) => {
      const x = paddingX + (idx / (points.length - 1)) * availableWidth;
      const y = chartHeight - paddingY - (p[key] / currentData.maxVal) * availableHeight;
      return { x, y, value: p[key], label: p.label };
    });
  };

  const consultCoords = getCoordinates(currentData.points, 'consultations');
  const labCoords = getCoordinates(currentData.points, 'labTests');

  // Build SVG path with smooth cubic bezier curves
  const buildSmoothPath = (coords: { x: number; y: number }[]) => {
    if (coords.length === 0) return '';
    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const curr = coords[i];
      const next = coords[i + 1];
      const cpx1 = curr.x + (next.x - curr.x) / 2;
      const cpy1 = curr.y;
      const cpx2 = curr.x + (next.x - curr.x) / 2;
      const cpy2 = next.y;
      d += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${next.x} ${next.y}`;
    }
    return d;
  };

  const consultLinePath = buildSmoothPath(consultCoords);
  const consultAreaPath = `${consultLinePath} L ${consultCoords[consultCoords.length - 1].x} ${chartHeight - paddingY} L ${consultCoords[0].x} ${chartHeight - paddingY} Z`;
  const labLinePath = buildSmoothPath(labCoords);

  // Donut chart segments with doctor capacity stats
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const donutSegments = [
    {
      label: language === 'en' ? 'Cardiology' : language === 'hi' ? 'कार्डियोलॉजी' : 'કાર્ડિયોલોજી',
      pct: 32,
      activeDocs: '14 Active Specialists',
      capacityPct: 92,
      color: '#10b981',
    },
    {
      label: language === 'en' ? 'Pediatrics' : language === 'hi' ? 'बाल रोग' : 'બાળરોગ',
      pct: 24,
      activeDocs: '11 Active Specialists',
      capacityPct: 85,
      color: '#0ea5e9',
    },
    {
      label: language === 'en' ? 'Orthopedics' : language === 'hi' ? 'हड्डी रोग' : 'હાડકાના રોગ',
      pct: 18,
      activeDocs: '9 Active Specialists',
      capacityPct: 78,
      color: '#f59e0b',
    },
    {
      label: language === 'en' ? 'Pathology Labs' : language === 'hi' ? 'पैथोलॉजी लैब्स' : 'પેથોલોજી લેબ્સ',
      pct: 16,
      activeDocs: '4 NABL Certified Labs',
      capacityPct: 96,
      color: '#8b5cf6',
    },
    {
      label: language === 'en' ? 'General Medicine' : language === 'hi' ? 'सामान्य चिकित्सा' : 'સામાન્ય તબીબ',
      pct: 10,
      activeDocs: '19 Active Specialists',
      capacityPct: 90,
      color: '#f43f5e',
    },
  ];

  // Dynamic KPI stats based on timeframe
  const kpiData = {
    '7d': {
      consults: '4,120+',
      growth: '+14% vs last week',
      growthHi: '+14% पिछले सप्ताह की तुलना में',
      growthGu: '+14% ગયા અઠવાડિયા કરતા વધુ',
      specialists: '185',
      pickupSpeed: '26 mins',
      satisfaction: '99.4%',
    },
    '30d': {
      consults: '18,500+',
      growth: '+28% monthly growth',
      growthHi: '+28% मासिक वृद्धि',
      growthGu: '+28% માસિક વૃદ્ધિ',
      specialists: '420+',
      pickupSpeed: '28 mins',
      satisfaction: '99.2%',
    },
    '12m': {
      consults: '124,000+',
      growth: '+142% annual growth',
      growthHi: '+142% वार्षिक वृद्धि',
      growthGu: '+142% વાર્ષિક વૃદ્ધિ',
      specialists: '850+',
      pickupSpeed: '29 mins',
      satisfaction: '99.1%',
    },
  }[timeRange];

  // SVG ECG continuous cardiac waveform pattern
  const ecgPathString =
    'M 0 45 L 35 45 L 42 35 L 48 55 L 53 10 L 60 80 L 65 45 L 85 45 L 92 38 L 98 45 L 140 45 ' +
    'L 175 45 L 182 35 L 188 55 L 193 10 L 200 80 L 205 45 L 225 45 L 232 38 L 238 45 L 280 45 ' +
    'L 315 45 L 322 35 L 328 55 L 333 10 L 340 80 L 345 45 L 365 45 L 372 38 L 378 45 L 420 45 ' +
    'L 455 45 L 462 35 L 468 55 L 473 10 L 480 80 L 485 45 L 505 45 L 512 38 L 518 45 L 560 45';

  let accumulatedDonutPct = 0;

  const pickLang = (en: string, hi: string, gu: string) =>
    language === 'en' ? en : language === 'hi' ? hi : gu;

  const comparisonCards = [
    {
      id: 'pickup' as const,
      title: pickLang(
        'Home Lab Sample Pickup',
        'घर बैठे लैब सैंपल पिकअप',
        'ઘરેબેઠા લેબ સેમ્પલ પિકઅપ'
      ),
      savedBadge: pickLang('Save ~2.5 Hrs', '2.5 घंटे बचाएं', '2.5 કલાક બચાવો'),
      desc: pickLang(
        'A trained technician collects your blood sample right from your home — no traffic or fasting wait.',
        'प्रमाणित लैब तकनीशियन सीधे आपके घर आकर सैंपल लेते हैं — न ट्रैफिक, न कतार।',
        'પ્રમાણિત ટેક્નિશિયન તમારા ઘરે આવીને સેમ્પલ લે છે — ટ્રાફિક કે લાઈન વગર.'
      ),
      setuLabel: pickLang('With Doctor Setu', 'Doctor Setu के साथ', 'Doctor Setu સાથે'),
      setuTime: pickLang('30 Mins at Home', '30 मिनट में घर पर', '30 મિનિટમાં ઘરે'),
      otherLabel: pickLang('Regular Labs', 'सामान्य लैब्स', 'સામાન્ય લેબ્સ'),
      otherTime: pickLang('2 – 4 Hours Wait', '2 – 4 घंटे का समय', '2 – 4 કલાક રાહ'),
      ctaLabel: pickLang('Book Home Pickup', 'होम पिकअप बुक करें', 'હોમ પિકઅપ બુક કરો'),
      action: 'lab' as const,
    },
    {
      id: 'consult' as const,
      title: pickLang(
        'Quick Clinic Consultation',
        'बिना इंतज़ार डॉक्टर परामर्श',
        'લાઈન વગર ડૉક્ટર મુલાકાત'
      ),
      savedBadge: pickLang('Save 60+ Mins', '60+ मिनट बचाएं', '60+ મિનિટ બચાવો'),
      desc: pickLang(
        'Book your exact time slot online and walk straight in to see your verified doctor without queues.',
        'ऑनलाइन स्लॉट बुक करें और क्लिनिक में बिना लंबी लाइन के तुरंत डॉक्टर से मिलें।',
        'ઓનલાઇન ટાઇમ સ્લોટ બુક કરો અને લાંબી લાઈનમાં ઊભા રહ્યા વિના ડૉક્ટરને મળો.'
      ),
      setuLabel: pickLang('With Doctor Setu', 'Doctor Setu के साथ', 'Doctor Setu સાથે'),
      setuTime: pickLang('< 10 Mins Wait', '10 मिनट से कम', '10 મિનિટથી ઓછી રાહ'),
      otherLabel: pickLang('Hospital OPD Lines', 'अस्पताल OPD कतार', 'હોસ્પિટલ OPD લાઈન'),
      otherTime: pickLang('60 – 90 Mins Queue', '60 – 90 मिनट कतार', '60 – 90 મિનિટ લાઈન'),
      ctaLabel: pickLang('Book Doctor Slot', 'डॉक्टर स्लॉट बुक करें', 'ડૉક્ટર સ્લોટ બુક કરો'),
      action: 'doctor' as const,
    },
    {
      id: 'report' as const,
      title: pickLang(
        'WhatsApp Digital Reports',
        'व्हाट्सएप पर डिजिटल रिपोर्ट',
        'WhatsApp પર ડિજિટલ રિપોર્ટ'
      ),
      savedBadge: pickLang('Same-Day PDF', 'उसी दिन रिपोर्ट', 'તે જ દિવસે PDF'),
      desc: pickLang(
        'Receive your verified NABL lab report PDF on WhatsApp & in your portal — no second trip to collect papers.',
        'NABL प्रमाणित डिजिटल PDF रिपोर्ट सीधे व्हाट्सएप पर पाएं — दोबारा लैब जाने की जरूरत नहीं।',
        'NABL પ્રમાણિત PDF રિપોર્ટ સીધો WhatsApp પર મેળવો — રિપોર્ટ લેવા ધક્કા નહીં.'
      ),
      setuLabel: pickLang('With Doctor Setu', 'Doctor Setu के साथ', 'Doctor Setu સાથે'),
      setuTime: pickLang('4 – 6 Hours (PDF)', '4 – 6 घंटे (PDF)', '4 – 6 કલાકમાં PDF'),
      otherLabel: pickLang('Other Centers', 'अन्य लैब सेंटर', 'અન્ય લેબ સેન્ટર'),
      otherTime: pickLang('24 – 48 Hours', '24 – 48 घंटे', '24 – 48 કલાક'),
      ctaLabel: pickLang('Book Lab Test', 'लैब टेस्ट बुक करें', 'લેબ ટેસ્ટ બુક કરો'),
      action: 'lab' as const,
    },
  ];

  const renderComparisonIcon = (id: 'pickup' | 'consult' | 'report') => {
    if (id === 'pickup') {
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    }
    if (id === 'consult') {
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    }
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    );
  };

  return (
    <section className={styles.analyticsSection} id="health-analytics">
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.ambientGlowLeft} aria-hidden="true" />

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span className={styles.liveIndicatorPulse} aria-hidden="true" />
            <span>
              {language === 'en'
                ? 'REAL-TIME CLINICAL INTELLIGENCE & TELEMETRY'
                : language === 'hi'
                ? 'रीयल-टाइम स्वास्थ्य एनालिटिक्स और डेटा'
                : 'લાઇવ ક્લિનિકલ ડેટા, ચાર્ટ્સ અને ટેલિમેટ્રી'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Transparent Healthcare <span>Backed by Visual Data</span>
              </>
            ) : language === 'hi' ? (
              <>
                पारदर्शी स्वास्थ्य सेवा <span>एनिमेटेड ग्राफ और डेटा</span>
              </>
            ) : (
              <>
                સંપૂર્ણ પારદર્શક સારવાર <span>એનિમેટેડ ચાર્ટ્સ અને ગ્રાફ સાથે</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Real-time telemetry showing live consultations, cardiac vitals, 30-min doorstep lab dispatch, and verified hospital performance across Gujarat.'
              : language === 'hi'
              ? 'गुजरात भर में लाइव परामर्श, कार्डियक वाइटल्स, 30-मिनट डोरस्टेप लैब डिलीवरी और अस्पताल प्रदर्शन डेटा।'
              : 'ગુજરાત ભરમાં લાઇવ કન્સલ્ટેશન, કાર્ડિયાક મોનિટરિંગ, 30 મિનિટમાં ડોરસ્ટેપ લેબ સેમ્પલ અને પ્રમાણિક આંકડાઓનું વિઝ્યુઅલ રિપ્રેઝન્ટેશન.'}
          </p>

          {/* Timeframe Switcher */}
          <div className={styles.timeFilterGroup} role="group" aria-label="Chart time range">
            <button
              type="button"
              className={`${styles.timeBtn} ${timeRange === '7d' ? styles.activeTime : ''}`}
              onClick={() => setTimeRange('7d')}
            >
              {language === 'en' ? '7 Days' : language === 'hi' ? '7 दिन' : '7 દિવસ'}
            </button>
            <button
              type="button"
              className={`${styles.timeBtn} ${timeRange === '30d' ? styles.activeTime : ''}`}
              onClick={() => setTimeRange('30d')}
            >
              {language === 'en' ? 'Last 30 Days' : language === 'hi' ? '30 दिन' : 'છેલ્લા 30 દિવસ'}
            </button>
            <button
              type="button"
              className={`${styles.timeBtn} ${timeRange === '12m' ? styles.activeTime : ''}`}
              onClick={() => setTimeRange('12m')}
            >
              {language === 'en' ? '12 Months' : language === 'hi' ? '12 महीने' : '12 મહિના'}
            </button>
          </div>
        </div>

        {/* 1. KPI Telemetry Stat Cards */}
        <div className={styles.kpiStatsRow}>
          {/* Card 1: Consultations */}
          <div className={`${styles.kpiCard} ${styles.kpiCardGreen}`}>
            <div className={styles.kpiMainRow}>
              <div className={`${styles.kpiIconWrap} ${styles.kpiIconGreen}`} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>{kpiData.consults}</span>
                <span className={styles.kpiLabel}>
                  {language === 'en'
                    ? 'Consultations Completed'
                    : language === 'hi'
                    ? 'परामर्श पूर्ण हुए'
                    : 'સફળ કન્સલ્ટેશન પૂર્ણ'}
                </span>
              </div>
            </div>
            <div className={styles.kpiFooter}>
              <span className={`${styles.kpiGrowthTag} ${styles.kpiTagGreen}`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
                <span>
                  {language === 'en'
                    ? kpiData.growth
                    : language === 'hi'
                    ? kpiData.growthHi
                    : kpiData.growthGu}
                </span>
              </span>
            </div>
          </div>

          {/* Card 2: Doctors on duty */}
          <div className={`${styles.kpiCard} ${styles.kpiCardTeal}`}>
            <div className={styles.kpiMainRow}>
              <div className={`${styles.kpiIconWrap} ${styles.kpiIconTeal}`} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </svg>
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>{kpiData.specialists}</span>
                <span className={styles.kpiLabel}>
                  {language === 'en'
                    ? 'On-Duty Verified Doctors'
                    : language === 'hi'
                    ? 'ड्यूटी पर सत्यापित डॉक्टर्स'
                    : 'ઓન-ડ્યુટી પ્રમાણિત ડૉક્ટર્સ'}
                </span>
              </div>
            </div>
            <div className={styles.kpiFooter}>
              <span className={`${styles.kpiGrowthTag} ${styles.kpiTagTeal}`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>
                  {language === 'en'
                    ? '100% Council Verified'
                    : language === 'hi'
                    ? '100% सत्यापित'
                    : '100% માન્યતા પ્રાપ્ત'}
                </span>
              </span>
            </div>
          </div>

          {/* Card 3: Doorstep lab pickup */}
          <div className={`${styles.kpiCard} ${styles.kpiCardEmerald}`}>
            <div className={styles.kpiMainRow}>
              <div className={`${styles.kpiIconWrap} ${styles.kpiIconEmerald}`} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>{kpiData.pickupSpeed}</span>
                <span className={styles.kpiLabel}>
                  {language === 'en'
                    ? 'Avg Doorstep Sample Pickup'
                    : language === 'hi'
                    ? 'घर बैठे लैब सैंपल पिकअप'
                    : 'ઘરબેઠા લેબ સેમ્પલ કલેક્શન'}
                </span>
              </div>
            </div>
            <div className={styles.kpiFooter}>
              <span className={`${styles.kpiGrowthTag} ${styles.kpiTagEmerald}`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>
                  {language === 'en'
                    ? 'Under 30 Mins Guaranteed'
                    : language === 'hi'
                    ? '30 मिनट के भीतर गारंटी'
                    : '30 મિનિટમાં ઘર આંગણે'}
                </span>
              </span>
            </div>
          </div>

          {/* Card 4: Patient satisfaction */}
          <div className={`${styles.kpiCard} ${styles.kpiCardAmber}`}>
            <div className={styles.kpiMainRow}>
              <div className={`${styles.kpiIconWrap} ${styles.kpiIconAmber}`} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div className={styles.kpiInfo}>
                <span className={styles.kpiValue}>{kpiData.satisfaction}</span>
                <span className={styles.kpiLabel}>
                  {language === 'en'
                    ? 'Patient Satisfaction Rating'
                    : language === 'hi'
                    ? 'रोगी संतुष्टि दर'
                    : 'દર્દી સંતોષ દર (રેટિંગ)'}
                </span>
              </div>
            </div>
            <div className={styles.kpiFooter}>
              <span className={`${styles.kpiGrowthTag} ${styles.kpiTagAmber}`}>
                <span>
                  {language === 'en'
                    ? '4.9/5 from 18,500+ reviews'
                    : language === 'hi'
                    ? '18,500+ सत्यापित समीक्षाएं'
                    : '18,500+ પ્રમાણિત રિવ્યૂ'}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* 2. LIVE CARDIAC ECG & PATIENT VITALS TELEMETRY COCKPIT */}
        <div className={styles.ecgMonitorContainer}>
          <div className={styles.ecgGridOverlay} aria-hidden="true" />

          {/* Header Bar */}
          <div className={styles.ecgHeaderBar}>
            <div className={styles.ecgTitleBadge}>
              <span className={styles.ecgStatusDot} aria-hidden="true" />
              <span className={styles.ecgTitleText}>
                {language === 'en'
                  ? 'PATIENT CLINICAL TELEMETRY & VITALS COCKPIT'
                  : language === 'hi'
                  ? 'मरीज क्लिनिकल टेलीमेट्री एवं वाइटल्स मॉनिटर'
                  : 'લાઇવ પેશન્ટ ક્લિનિકલ ટેલિમેટ્રી અને વાઇટલ્સ મોનિટર'}
              </span>
            </div>
            <div className={styles.ecgHospitalTag} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" />
              </svg>
              <span>LIVE FEED • APOLLO, STERLING &amp; ZYDUS NETWORKS</span>
            </div>
          </div>

          {/* Real-time ECG Oscilloscope Wave + Vitals Readouts */}
          <div className={styles.ecgVitalsGrid}>
            {/* Animated Medical Waveform */}
            <div className={styles.ecgWaveWrap}>
              <svg viewBox="0 0 560 90" className={styles.ecgSvgWave} preserveAspectRatio="none">
                <path d={ecgPathString} />
              </svg>
              <div className={styles.ecgSweepBeam} aria-hidden="true" />
            </div>

            {/* Vital 1: Heart Rate */}
            <div className={styles.vitalCard}>
              <div className={styles.vitalHeader}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={styles.vitalHeartIcon} aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <span>PULSE / BPM</span>
              </div>
              <div className={styles.vitalNumber}>
                72<span className={styles.vitalUnit}>BPM</span>
              </div>
              <div className={`${styles.vitalStatus} ${styles.statusGreen}`}>
                <span>●</span> Normal Sinus
              </div>
            </div>

            {/* Vital 2: SpO2 */}
            <div className={styles.vitalCard}>
              <div className={styles.vitalHeader}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                </svg>
                <span>OXYGEN SpO2</span>
              </div>
              <div className={styles.vitalNumber}>
                99<span className={styles.vitalUnit}>%</span>
              </div>
              <div className={`${styles.vitalStatus} ${styles.statusCyan}`}>
                <span>●</span> Optimal Saturation
              </div>
            </div>

            {/* Vital 3: Blood Pressure */}
            <div className={styles.vitalCard}>
              <div className={styles.vitalHeader}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <span>BLOOD PRESSURE</span>
              </div>
              <div className={styles.vitalNumber}>
                120<span className={styles.vitalUnit}>/80</span>
              </div>
              <div className={`${styles.vitalStatus} ${styles.statusGreen}`}>
                <span>●</span> Balanced mmHg
              </div>
            </div>

            {/* Vital 4: Body Temp */}
            <div className={styles.vitalCard}>
              <div className={styles.vitalHeader}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                </svg>
                <span>BODY TEMP</span>
              </div>
              <div className={styles.vitalNumber}>
                98.4<span className={styles.vitalUnit}>°F</span>
              </div>
              <div className={`${styles.vitalStatus} ${styles.statusAmber}`}>
                <span>●</span> Afebrile / Normal
              </div>
            </div>
          </div>

          {/* Live Dispatch Marquee Ticker */}
          <div className={styles.telemetryTickerWrap}>
            <div className={styles.tickerBadgeShield}>
              <span className={styles.tickerLabelTag}>LIVE DISPATCH</span>
            </div>
            <div className={styles.tickerViewport}>
              <div className={styles.tickerFeedSlider}>
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>Dr. Rohan Sharma concluded cardiology OPD (Ahmedabad)</span>
                </div>
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>NABL Phlebotomist picked doorstep blood sample in 24 mins (Surat)</span>
                </div>
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>Dr. Anjali Sharma accepted pediatric consultation (Vadodara)</span>
                </div>
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>WhatsApp Digital Lab Report delivered in 4.2 hours (Rajkot)</span>
                </div>
                {/* Duplicate for seamless infinite loop */}
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>Dr. Rohan Sharma concluded cardiology OPD (Ahmedabad)</span>
                </div>
                <div className={styles.tickerFeedItem}>
                  <span className={styles.tickerDot} />
                  <span>NABL Phlebotomist picked doorstep blood sample in 24 mins (Surat)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Main Visual Charts Grid (Area Chart + Interactive Donut) */}
        <div className={styles.chartsGrid}>
          {/* Chart 1: SVG Multi-Curve Animated Trend Chart */}
          <div className={styles.chartCard}>
            <div className={styles.chartCardHeader}>
              <div className={styles.chartTitleWrap}>
                <h3>
                  {language === 'en'
                    ? 'Clinical Consultations & Diagnostics Growth'
                    : language === 'hi'
                    ? 'क्लिनिकल परामर्श और लैब परीक्षण विकास'
                    : 'ડૉક્ટર કન્સલ્ટેશન અને લેબ ટેસ્ટિંગ ગ્રોથ'}
                </h3>
                <p>
                  {language === 'en'
                    ? 'Interactive visual graph comparing patient consultations vs doorstep lab tests.'
                    : language === 'hi'
                    ? 'मरीज परामर्श और लैब टेस्ट का तुलनात्मक ग्राफिकल विश्लेषण।'
                    : 'OPD કન્સલ્ટેશન અને ઘરબેઠા લેબ ટેસ્ટ સેમ્પલનું ગ્રાફિકલ વિશ્લેષણ.'}
                </p>
              </div>

              <div className={styles.chartLegendGroup}>
                <div className={styles.legendItem}>
                  <span className={styles.legendDotGreen} />
                  <span>
                    {language === 'en'
                      ? 'Doctor Consults'
                      : language === 'hi'
                      ? 'डॉक्टर परामर्श'
                      : 'ડૉક્ટર કન્સલ્ટેશન'}
                  </span>
                </div>
                <div className={styles.legendItem}>
                  <span className={styles.legendDotTeal} />
                  <span>
                    {language === 'en'
                      ? 'Lab Tests'
                      : language === 'hi'
                      ? 'लैब टेस्ट'
                      : 'લેબ ટેસ્ટ'}
                  </span>
                </div>
              </div>
            </div>

            {/* SVG Area and Line Visual with Keyframe Animation */}
            <div className={styles.svgChartWrap}>
              <svg
                key={timeRange}
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className={styles.svgChart}
                preserveAspectRatio="none"
                aria-label="Clinical Consultations Line Chart"
              >
                <defs>
                  {/* Emerald Green Area Gradient */}
                  <linearGradient id="chartGreenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Dashed Gridlines */}
                {[0.25, 0.5, 0.75, 1.0].map((ratio, i) => {
                  const y = chartHeight - paddingY - ratio * availableHeight;
                  return (
                    <line
                      key={i}
                      x1={paddingX}
                      y1={y}
                      x2={chartWidth - paddingX}
                      y2={y}
                      className={styles.chartGridLine}
                    />
                  );
                })}

                {/* Green Consultations Shaded Area (Fade in) */}
                <path
                  d={consultAreaPath}
                  fill="url(#chartGreenGrad)"
                  className={styles.animatedSvgArea}
                />

                {/* Sky Blue Lab Tests Line (Animated Draw) */}
                <path
                  d={labLinePath}
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className={styles.animatedSvgLineBlue}
                />

                {/* Green Doctor Consultations Line (Animated Draw) */}
                <path
                  d={consultLinePath}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className={styles.animatedSvgLineGreen}
                />

                {/* Data Points - Consultations with Interactive Tooltip */}
                {consultCoords.map((pt, idx) => (
                  <g
                    key={`c-${idx}`}
                    onMouseEnter={() => setHoveredPointIndex(idx)}
                    onMouseLeave={() => setHoveredPointIndex(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredPointIndex === idx ? '7' : '4.5'}
                      fill="#ffffff"
                      stroke="#10b981"
                      strokeWidth={hoveredPointIndex === idx ? '3.5' : '2.5'}
                      style={{ transition: 'all 0.2s ease' }}
                    />
                    {/* Tooltip on Hover */}
                    {hoveredPointIndex === idx && (
                      <g>
                        <rect
                          x={pt.x - 48}
                          y={pt.y - 38}
                          width="96"
                          height="26"
                          rx="8"
                          fill="#090d16"
                          stroke="#10b981"
                          strokeWidth="1"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 21}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="11"
                          fontWeight="800"
                        >
                          {pt.value} visits
                        </text>
                      </g>
                    )}
                  </g>
                ))}

                {/* Data Points - Lab Tests */}
                {labCoords.map((pt, idx) => (
                  <circle
                    key={`l-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.5"
                    fill="#ffffff"
                    stroke="#0ea5e9"
                    strokeWidth="2"
                  />
                ))}

                {/* X-Axis Labels */}
                {currentData.points.map((p, idx) => {
                  const x = paddingX + (idx / (currentData.points.length - 1)) * availableWidth;
                  return (
                    <text
                      key={idx}
                      x={x}
                      y={chartHeight - 4}
                      textAnchor="middle"
                      className={styles.chartAxisLabel}
                    >
                      {p.label}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Chart 2: SVG Donut Chart with Department Capacity Meters */}
          <div className={styles.chartCard}>
            <div className={styles.chartCardHeader}>
              <div className={styles.chartTitleWrap}>
                <h3>
                  {language === 'en'
                    ? 'Patient Volume by Specialty'
                    : language === 'hi'
                    ? 'विभाग-वार मरीज वितरण'
                    : 'વિભાગ મુજબ દર્દીઓની વહેંચણી'}
                </h3>
                <p>
                  {language === 'en'
                    ? 'Clinical department distribution and live doctor capacity.'
                    : language === 'hi'
                    ? 'विशेषता के अनुसार परामर्श विभाजन और डॉक्टर क्षमता।'
                    : 'કયા વિભાગમાં સૌથી વધુ દર્દીઓ તપાસ કરાવી રહ્યા છે.'}
                </p>
              </div>
            </div>

            <div className={styles.donutChartContainer}>
              {/* SVG Donut Visual */}
              <div className={styles.donutSvgWrap}>
                <svg
                  viewBox="0 0 160 160"
                  style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}
                  aria-label="Department Distribution Donut Chart"
                >
                  {donutSegments.map((segment, idx) => {
                    const strokeDash = (segment.pct / 100) * circumference;
                    const strokeOffset = -((accumulatedDonutPct / 100) * circumference);
                    accumulatedDonutPct += segment.pct;

                    const isHovered = selectedDeptIndex === idx;

                    return (
                      <circle
                        key={idx}
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="transparent"
                        stroke={segment.color}
                        strokeWidth={isHovered ? '24' : '20'}
                        strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="round"
                        style={{
                          transition: 'all 0.3s ease',
                          cursor: 'pointer',
                          filter: isHovered ? `drop-shadow(0 0 8px ${segment.color})` : 'none',
                        }}
                        onMouseEnter={() => setSelectedDeptIndex(idx)}
                        onMouseLeave={() => setSelectedDeptIndex(null)}
                      />
                    );
                  })}
                </svg>

                {/* Center Total Count Label */}
                <div className={styles.donutCenterLabel}>
                  <div className={styles.donutCenterValue}>18.5k+</div>
                  <div className={styles.donutCenterSub}>
                    {language === 'en'
                      ? 'Total Patients'
                      : language === 'hi'
                      ? 'कुल मरीज'
                      : 'કુલ દર્દીઓ'}
                  </div>
                </div>
              </div>

              {/* Department Color Legend List + Capacity Bars */}
              <div className={styles.donutLegendList}>
                {donutSegments.map((seg, idx) => {
                  const isActive = selectedDeptIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`${styles.donutLegendRow} ${isActive ? styles.activeRow : ''}`}
                      onMouseEnter={() => setSelectedDeptIndex(idx)}
                      onMouseLeave={() => setSelectedDeptIndex(null)}
                    >
                      <div className={styles.donutLegendTop}>
                        <div className={styles.donutDeptName}>
                          <span className={styles.colorIndicator} style={{ background: seg.color }} />
                          <span>{seg.label}</span>
                        </div>
                        <span className={styles.donutPercent}>{seg.pct}%</span>
                      </div>

                      {/* Mini Volume Bar */}
                      <div className={styles.deptCapacityBar}>
                        <div
                          className={styles.deptCapacityFill}
                          style={{
                            width: `${Math.min(100, Math.round((seg.pct / 32) * 100))}%`,
                            background: seg.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Patient-Friendly Time-Saved Comparison & Quick Booking */}
        <div className={styles.benchmarkCard}>
          <div className={styles.benchmarkHeader}>
            <div className={styles.chartTitleWrap}>
              <h3>
                {pickLang(
                  'Save Hours on Every Visit & Lab Test',
                  'हर डॉक्टर विज़िट और लैब टेस्ट में समय बचाएं',
                  'દરેક ડૉક્ટર મુલાકાત અને લેબ ટેસ્ટમાં કલાકો બચાવો'
                )}
              </h3>
              <p>
                {pickLang(
                  'Compare how much easier and faster your care is with Doctor Setu — book directly in one click.',
                  'देखें Doctor Setu के साथ आपका समय और मेहनत कैसे बचती है — एक क्लिक में तुरंत बुक करें।',
                  'જુઓ Doctor Setu સાથે તમારો સમય અને મહેનત કેવી રીતે બચે છે — એક ક્લિકમાં બુક કરો.'
                )}
              </p>
            </div>
            <span className={styles.benchmarkVerifiedBadge}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>
                {pickLang(
                  'Verified Patient Benefits',
                  'मरीजों के लिए आसान व तेज सेवा',
                  'દર્દીઓ માટે સરળ અને ઝડપી સેવા'
                )}
              </span>
            </span>
          </div>

          <div className={styles.benchmarkBarsGrid}>
            {comparisonCards.map((card) => (
              <div key={card.id} className={styles.benchmarkItem}>
                <div className={styles.benchmarkTopRow}>
                  <div className={styles.benchmarkMetricTitle}>
                    <span className={styles.benchmarkIconBadge} aria-hidden="true">
                      {renderComparisonIcon(card.id)}
                    </span>
                    <span>{card.title}</span>
                  </div>
                  <span className={styles.timeSavedPill}>{card.savedBadge}</span>
                </div>

                <p className={styles.benchmarkComparisonDesc}>{card.desc}</p>

                <div className={styles.compareStack}>
                  <div className={styles.compareRowSetu}>
                    <span className={styles.compareLabelGroup}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span className={styles.compareSetuLabel}>{card.setuLabel}</span>
                    </span>
                    <span className={styles.compareSetuValue}>{card.setuTime}</span>
                  </div>

                  <div className={styles.compareRowOther}>
                    <span className={styles.compareLabelGroup}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span className={styles.compareOtherLabel}>{card.otherLabel}</span>
                    </span>
                    <span className={styles.compareOtherValue}>{card.otherTime}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.benchmarkBookBtn}
                  onClick={() => {
                    if (card.action === 'doctor') {
                      if (onBookDoctorSlot) {
                        onBookDoctorSlot();
                      } else {
                        document.getElementById('doctor-booking')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    } else if (onBookLabTest) {
                      onBookLabTest();
                    } else {
                      document.getElementById('lab-booking')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  <span>{card.ctaLabel}</span>
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
