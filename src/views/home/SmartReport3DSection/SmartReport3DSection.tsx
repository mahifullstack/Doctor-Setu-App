'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
import styles from './SmartReport3DSection.module.css';

export const SmartReport3DSection: React.FC = () => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const dashboardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = dashboardRef.current;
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

  const biomarkerMetrics = [
    {
      title: 'Blood Sugar (HbA1c)',
      titleHi: 'रक्त शर्करा (HbA1c)',
      titleGu: 'બ્લડ સુગર (HbA1c)',
      value: '5.4',
      unit: '%',
      pct: 54,
      color: '#22d38a',
      status: 'Normal / Controlled',
      statusHi: 'सामान्य / नियंत्रित',
      statusGu: 'સામાન્ય / નિયંત્રિત',
    },
    {
      title: 'Total Cholesterol',
      titleHi: 'कोलेस्ट्रॉल स्तर',
      titleGu: 'કુલ કોલેસ્ટ્રોલ',
      value: '168',
      unit: 'mg/dL',
      pct: 68,
      color: '#38bdf8',
      status: 'Optimal Lipid Level',
      statusHi: 'उत्तम लिपिड स्तर',
      statusGu: 'યોગ્ય લિપિડ લેવલ',
    },
    {
      title: 'Vitamin D3',
      titleHi: 'विटामिन डी3',
      titleGu: 'વિટામિન ડી3',
      value: '46',
      unit: 'ng/mL',
      pct: 76,
      color: '#fbbf24',
      status: 'Adequate Reserve',
      statusHi: 'पर्याप्त स्तर',
      statusGu: 'પર્યાપ્ત પ્રમાણ',
    },
    {
      title: 'Hemoglobin (CBC)',
      titleHi: 'हीमोग्लोबिन (CBC)',
      titleGu: 'હિમોગ્લોબિન (CBC)',
      value: '14.2',
      unit: 'g/dL',
      pct: 85,
      color: '#a78bfa',
      status: 'Healthy Red Count',
      statusHi: 'स्वस्थ रक्त कोशिकाएं',
      statusGu: 'સ્વસ્થ કાઉન્ટ',
    },
  ];

  const diagnosticSteps = [
    {
      num: 1,
      heading:
        language === 'en'
          ? '30-Min Doorstep Pickup'
          : language === 'hi'
          ? '30 मिनट में घर पर पिकअप'
          : '30 મિનિટમાં ઘરબેઠા સેમ્પલ',
      desc:
        language === 'en'
          ? 'Certified NABL phlebotomist collects blood samples safely at home.'
          : language === 'hi'
          ? 'प्रमाणित फ्लेबोटोमिस्ट घर आकर सुरक्षित नमूना एकत्र करते हैं।'
          : 'ટ્રેઇન્ડ ટેકનિશિયન તમારા ઘરે આવીને સેમ્પલ કલેક્ટ કરે છે.',
    },
    {
      num: 2,
      heading:
        language === 'en'
          ? 'Automated Lab Analysis'
          : language === 'hi'
          ? 'पूर्ण स्वचालित लैब विश्लेषण'
          : 'ઓટોમેટેડ ટેસ્ટિંગ એનાલિસિસ',
      desc:
        language === 'en'
          ? 'Processed on high-throughput robotic analyzers with double-verification.'
          : language === 'hi'
          ? 'रोबोटिक मशीनों द्वारा डबल-वेरिफिकेशन के साथ सटीक परीक्षण।'
          : 'અદ્યતન રોબોટિક મશીનો દ્વારા ચોક્કસ લેબ વિશ્લેષણ.',
    },
    {
      num: 3,
      heading:
        language === 'en'
          ? 'WhatsApp PDF in 4 Hours'
          : language === 'hi'
          ? '4 घंटे में व्हाट्सएप रिपोर्ट'
          : '4 કલાકમાં WhatsApp રિપોર્ટ',
      desc:
        language === 'en'
          ? 'Digital smart PDF delivered to WhatsApp with doctor explanation notes.'
          : language === 'hi'
          ? 'डॉक्टर के सुझावों के साथ सीधे आपके फोन पर डिजिटल रिपोर्ट।'
          : 'ડૉક્ટર અભિપ્રાય અને QR વેરિફિકેશન સાથે સીધો રિપોર્ટ.',
    },
  ];

  return (
    <section className={styles.smartReport3dSection} id="smart-reports">
      <div className={styles.ambientBackglow} aria-hidden="true" />

      <div className="container">
        {/* Section Header */}
        <ScrollReveal variant="up" className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span>
              {language === 'en'
                ? '3D SMART DIGITAL HEALTH LOCKER'
                : language === 'hi'
                ? '3D डिजिटल हेल्थ लॉकर एवं व्हाट्सएप रिपोर्ट'
                : '3D ડિજિટલ હેલ્થ લોકર અને WhatsApp રિપોર્ટ'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Verified Diagnostic Reports in <span>4 Hours on WhatsApp</span>
              </>
            ) : language === 'hi' ? (
              <>
                व्हाट्सएप पर सत्यापित लैब रिपोर्ट <span>सिर्फ 4 घंटे में</span>
              </>
            ) : (
              <>
                પ્રમાણિત NABL લેબ રિપોર્ટ <span>WhatsApp પર માત્ર 4 કલાકમાં</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'No more waiting days for diagnostic papers. Receive verified digital PDF reports with doctor explanation notes and QR certifications straight to your smartphone.'
              : language === 'hi'
              ? 'लैब रिपोर्ट के लिए दिनों का इंतजार खत्म। सीधे अपने व्हाट्सएप पर डॉक्टर परामर्श नोट और QR सत्यापन के साथ प्रमाणित रिपोर्ट पाएं।'
              : 'રિપોર્ટ માટે દિવસો સુધી રાહ જોવાની જરૂર નથી. ડૉક્ટર નોટ્સ અને QR પ્રમાણપત્ર સાથે સીધો પીડીએફ રિપોર્ટ તમારા WhatsApp પર મેળવો.'}
          </p>
        </ScrollReveal>

        {/* 3D Isometric Showcase Grid */}
        <div className={styles.smart3dGrid}>
          {/* Left: 3D Smartphone Device Mockup with Real Photo */}
          <ScrollReveal variant="left" className={styles.phone3dStage}>
            <div className={styles.phoneDeviceFrame}>
              {/* Phone Status Bar */}
              <div className={styles.phoneStatusBar}>
                <span>09:41</span>
                <div className={styles.cameraNotch} />
                <span>5G 100%</span>
              </div>

              {/* Screen Content: Live Consult Photo */}
              <div className={styles.phoneScreen}>
                <div className={styles.consultImageWrap}>
                  <Image
                    src="/images/live-consult.jpg"
                    alt="Doctor Setu Tele-consultation"
                    fill
                    className={styles.consultPhoto}
                    sizes="320px"
                  />
                </div>
              </div>

              {/* Floating 3D Layer 1: WhatsApp Notification Card */}
              <div className={styles.floatingGlassCard1}>
                <div className={styles.whatsappIconWrap} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div className={styles.floatingCardContent}>
                  <span className={styles.floatingCardSender}>Doctor Setu Diagnostics</span>
                  <span className={styles.floatingCardText}>
                    {language === 'en'
                      ? 'Your Complete Blood Count & Lipid Report is ready (Download PDF)'
                      : language === 'hi'
                      ? 'आपकी सीबीसी एवं लिपिड प्रोफाइल रिपोर्ट तैयार है (PDF डाउनलोड करें)'
                      : 'તમારો કમ્પ્લીટ બ્લડ કાઉન્ટ રિપોર્ટ તૈયાર છે (PDF ડાઉનલોડ કરો)'}
                  </span>
                </div>
              </div>

              {/* Floating 3D Layer 2: NABL QR Stamp */}
              <div className={styles.floatingGlassCard2}>
                <div className={styles.nablShieldPill}>
                  <span>100% NABL ACCREDITED</span>
                </div>
                <div className={styles.qrStampWrap}>QR VERIFIED</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Interactive 2x2 Circular Biomarker Gauges + Vertical 3-Step Flow */}
          <ScrollReveal variant="right" delayMs={110}>
          <div
            ref={dashboardRef}
            className={`${styles.biomarkerDashboard} ${isVisible ? styles.dashboardVisible : ''}`}
          >
            <div className={styles.dashboardHeader}>
              <div className={styles.dashTitleWrap}>
                <h3>
                  {language === 'en'
                    ? 'Automated Visual Biomarker Gauges'
                    : language === 'hi'
                    ? 'स्वचालित बायोमार्कर हेल्थ मीटर'
                    : 'ઓટોમેટેડ બાયોમાર્કર હેલ્થ મીટર્સ'}
                </h3>
                <p>
                  {language === 'en'
                    ? 'Key diagnostic vitals extracted and color-coded for instant readability.'
                    : language === 'hi'
                    ? 'तुरंत समझ आने वाले कलर-कोडेड महत्वपूर्ण स्वास्थ्य मानक।'
                    : 'સરળતાથી સમજી શકાય તેવા કલર-કોડેડ લેબ રિપોર્ટ પેરામીટર્સ.'}
                </p>
              </div>

              <div className={styles.turnaroundBadge}>
                {language === 'en'
                  ? '4-Hour Turnaround'
                  : language === 'hi'
                  ? '4 घंटे में रिपोर्ट'
                  : '4 કલાકમાં રિપોર્ટ'}
              </div>
            </div>

            <div className={styles.sampleLabel}>
              {language === 'en'
                ? 'Sample report values'
                : language === 'hi'
                ? 'सैंपल रिपोर्ट मान'
                : 'સેમ્પલ રિપોર્ટ મૂલ્યો'}
            </div>

            {/* 2x2 Large Circular Animated SVG Gauges */}
            <div className={styles.biomarkerGaugesFrame}>
              <div className={styles.biomarkerGaugesGrid}>
                {biomarkerMetrics.map((gauge, idx) => {
                  const radius = 92;
                  const circumference = 2 * Math.PI * radius;
                  const targetOffset = circumference * (1 - gauge.pct / 100);

                  return (
                    <div
                      key={gauge.title}
                      className={styles.gaugeRingItem}
                      style={
                        {
                          '--ring-color': gauge.color,
                          animationDelay: `${idx * 90}ms`,
                        } as React.CSSProperties
                      }
                    >
                      <div className={styles.gaugeRingGlow} aria-hidden="true" />
                      <svg viewBox="0 0 200 200" className={styles.gaugeRingSvg}>
                        <circle
                          cx="100"
                          cy="100"
                          r={radius}
                          fill="transparent"
                          stroke="#202c3f"
                          strokeWidth="6.5"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r={radius}
                          fill="transparent"
                          stroke={gauge.color}
                          strokeWidth="6.5"
                          strokeDasharray={circumference}
                          strokeDashoffset={isVisible ? targetOffset : circumference}
                          strokeLinecap="round"
                          className={styles.gaugeProgressArc}
                          style={
                            {
                              '--arc-circumference': `${circumference}`,
                              '--arc-offset': `${targetOffset}`,
                              animationDelay: `${140 + idx * 120}ms`,
                            } as React.CSSProperties
                          }
                        />
                      </svg>

                      <div className={styles.gaugeRingContent}>
                        <span className={styles.gaugeTitleText}>
                          {language === 'en'
                            ? gauge.title
                            : language === 'hi'
                            ? gauge.titleHi
                            : gauge.titleGu}
                        </span>

                        <span className={styles.gaugeValueRow}>
                          <span className={styles.gaugeValueNum}>{gauge.value}</span>
                          <span className={styles.gaugeValueUnit}>{gauge.unit}</span>
                        </span>

                        <span
                          className={styles.gaugeStatusPill}
                          style={{
                            color: gauge.color,
                            borderColor: `${gauge.color}99`,
                          }}
                        >
                          {language === 'en'
                            ? gauge.status
                            : language === 'hi'
                            ? gauge.statusHi
                            : gauge.statusGu}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Vertical 3-Step Doorstep Timeline */}
            <div className={styles.timelineSection}>
              <div className={styles.timelineTitle}>
                {language === 'en'
                  ? 'SEAMLESS 3-STEP DIAGNOSTIC FLOW'
                  : language === 'hi'
                  ? 'सरल 3-चरणीय डायग्नोस्टिक प्रक्रिया'
                  : 'સરળ 3-સ્ટેપ લેબ ટેસ્ટિંગ પ્રક્રિયા'}
              </div>

              <div className={styles.timelineVerticalList}>
                <div className={styles.timelineConnectorLine} aria-hidden="true" />
                {diagnosticSteps.map((step, idx) => (
                  <div
                    key={step.num}
                    className={styles.timelineStepRow}
                    style={{ animationDelay: `${260 + idx * 110}ms` }}
                  >
                    <div className={styles.stepNumberBadge}>{step.num}</div>
                    <div className={styles.stepTextCol}>
                      <div className={styles.stepHeading}>{step.heading}</div>
                      <div className={styles.stepDescription}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

