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

export const HealthAnalyticsSection: React.FC = () => {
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
          <div className={styles.kpiCard}>
            <div className={styles.kpiIconWrap} aria-hidden="true">
              🩺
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
              <span className={styles.kpiGrowthTag}>
                <span>▲</span>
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
          <div className={styles.kpiCard}>
            <div className={styles.kpiIconWrap} aria-hidden="true">
              👨‍⚕️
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
              <span className={styles.kpiGrowthTag} style={{ color: '#0284c7' }}>
                <span>●</span>
                <span>
                  {language === 'en'
                    ? '100% Medical Council Verified'
                    : language === 'hi'
                    ? '100% सत्यापित क्रेडेंशियल्स'
                    : '100% માન્યતા પ્રાપ્ત'}
                </span>
              </span>
            </div>
          </div>

          {/* Card 3: Doorstep lab pickup */}
          <div className={styles.kpiCard}>
            <div className={styles.kpiIconWrap} aria-hidden="true">
              ⚡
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
              <span className={styles.kpiGrowthTag} style={{ color: '#059669' }}>
                <span>⚡</span>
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
          <div className={styles.kpiCard}>
            <div className={styles.kpiIconWrap} aria-hidden="true">
              ⭐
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
              <span className={styles.kpiGrowthTag} style={{ color: '#d97706' }}>
                <span>★</span>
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
            <div className={styles.ecgHospitalTag}>
              <span>⚡ LIVE FEED • APOLLO, STERLING & ZYDUS NETWORKS</span>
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
                <span className={styles.vitalHeartIcon}>❤️</span>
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
                <span>🫁</span>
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
                <span>🩺</span>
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
                <span>🌡️</span>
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

                      {/* Mini Capacity Bar */}
                      <div className={styles.deptCapacityBar}>
                        <div
                          className={styles.deptCapacityFill}
                          style={{
                            width: `${seg.capacityPct}%`,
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

        {/* 4. Speed & Service Benchmark Comparison with Animated Progress Bars */}
        <div className={styles.benchmarkCard}>
          <div className={styles.benchmarkHeader}>
            <div className={styles.chartTitleWrap}>
              <h3>
                {language === 'en'
                  ? 'Performance & Speed Benchmarks: Doctor Setu vs Conventional Care'
                  : language === 'hi'
                  ? 'गति एवं सेवा तुलना: डॉक्टर सेतु बनाम सामान्य स्वास्थ्य सेवा'
                  : 'ઝડપ અને સુવિધાની સરખામણી: ડૉક્ટર સેતુ વિરુદ્ધ સામાન્ય પદ્ધતિ'}
              </h3>
              <p>
                {language === 'en'
                  ? 'Independently measured turn-around times and patient convenience metrics.'
                  : language === 'hi'
                  ? 'प्रमाणित समय बचत और मरीज सुविधा मेट्रिक्स।'
                  : 'ઓછામાં ઓછા સમયમાં ઉત્તમ સારવાર અને વિશ્વસનીય રિપોર્ટિંગ.'}
              </p>
            </div>
          </div>

          <div className={styles.benchmarkBarsGrid}>
            {/* Benchmark 1 */}
            <div className={styles.benchmarkItem}>
              <div className={styles.benchmarkMetricTitle}>
                <span>🏠</span>
                <span>
                  {language === 'en'
                    ? 'Doorstep Lab Sample Pickup'
                    : language === 'hi'
                    ? 'घर बैठे लैब सैंपल पिकअप'
                    : 'ઘરબેઠા લેબ સેમ્પલ કલેક્શન'}
                </span>
              </div>
              <div className={styles.benchmarkComparisonDesc}>
                {language === 'en'
                  ? 'Certified phlebotomist arrival time at your home.'
                  : language === 'hi'
                  ? 'घर पर सैंपल लेने का औसत समय।'
                  : 'તમારા ઘરે કલેક્શન ટીમ પહોંચવાનો સમય.'}
              </div>

              <div className={styles.barTrackGroup}>
                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barSetuLabel}>Doctor Setu (30 Mins Guaranteed)</span>
                    <span className={styles.barSetuLabel}>96% Faster</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillPrimary} style={{ width: '92%' }} />
                  </div>
                </div>

                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barOtherLabel}>Traditional Labs (2 - 4 Hours)</span>
                    <span className={styles.barOtherLabel}>Slow</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillMuted} style={{ width: '30%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Benchmark 2 */}
            <div className={styles.benchmarkItem}>
              <div className={styles.benchmarkMetricTitle}>
                <span>⏱️</span>
                <span>
                  {language === 'en'
                    ? 'Doctor Consultation Wait Time'
                    : language === 'hi'
                    ? 'डॉक्टर परामर्श प्रतीक्षा समय'
                    : 'ડૉક્ટર કન્સલ્ટેશન માટે રાહ જોવાનો સમય'}
                </span>
              </div>
              <div className={styles.benchmarkComparisonDesc}>
                {language === 'en'
                  ? 'Average wait time before seeing the specialist.'
                  : language === 'hi'
                  ? 'डॉक्टर से मिलने से पहले का प्रतीक्षा समय।'
                  : 'તબીબને મળતા પહેલા લાઈનમાં રાહ જોવાનો સમય.'}
              </div>

              <div className={styles.barTrackGroup}>
                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barSetuLabel}>Doctor Setu (&lt; 10 Mins VIP Slot)</span>
                    <span className={styles.barSetuLabel}>Zero Line</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillPrimary} style={{ width: '94%' }} />
                  </div>
                </div>

                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barOtherLabel}>Hospital OPD Lines (60 - 90 Mins)</span>
                    <span className={styles.barOtherLabel}>High Queue</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillMuted} style={{ width: '22%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Benchmark 3 */}
            <div className={styles.benchmarkItem}>
              <div className={styles.benchmarkMetricTitle}>
                <span>⚡</span>
                <span>
                  {language === 'en'
                    ? 'Digital Report on WhatsApp'
                    : language === 'hi'
                    ? 'व्हाट्सएप पर डिजिटल रिपोर्ट'
                    : 'WhatsApp પર ઝડપી ડિજિટલ રિપોર્ટ'}
                </span>
              </div>
              <div className={styles.benchmarkComparisonDesc}>
                {language === 'en'
                  ? 'Verified diagnostic report delivered straight to your phone.'
                  : language === 'hi'
                  ? 'सीधे फोन पर सत्यापित रिपोर्ट डिलीवरी समय।'
                  : 'લેબ રિપોર્ટ સીધો તમારા ફોન પર આવવાનો સમય.'}
              </div>

              <div className={styles.barTrackGroup}>
                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barSetuLabel}>Doctor Setu (4 - 6 Hours)</span>
                    <span className={styles.barSetuLabel}>Same Day</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillPrimary} style={{ width: '88%' }} />
                  </div>
                </div>

                <div className={styles.barRow}>
                  <div className={styles.barLabelLine}>
                    <span className={styles.barOtherLabel}>Other Centers (24 - 48 Hours)</span>
                    <span className={styles.barOtherLabel}>Next Day</span>
                  </div>
                  <div className={styles.barFillTrack}>
                    <div className={styles.barFillMuted} style={{ width: '28%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
