'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import styles from './SmartReport3DSection.module.css';

export const SmartReport3DSection: React.FC = () => {
  const { language } = useLanguage();

  const biomarkerMetrics = [
    {
      title: 'Blood Sugar (HbA1c)',
      titleHi: 'रक्त शर्करा (HbA1c)',
      titleGu: 'બ્લડ સુગર (HbA1c)',
      value: '5.4%',
      pct: 54,
      color: '#10b981',
      status: 'Normal / Controlled',
      statusHi: 'सामान्य / नियंत्रित',
      statusGu: 'સામાન્ય / નિયંત્રિત',
    },
    {
      title: 'Total Cholesterol',
      titleHi: 'कोलेस्ट्रॉल स्तर',
      titleGu: 'કુલ કોલેસ્ટ્રોલ',
      value: '168 mg/dL',
      pct: 68,
      color: '#0ea5e9',
      status: 'Optimal Lipid Level',
      statusHi: 'उत्तम लिपिड स्तर',
      statusGu: 'યોગ્ય લિપિડ લેવલ',
    },
    {
      title: 'Vitamin D3',
      titleHi: 'विटामिन डी3',
      titleGu: 'વિટામિન ડી3',
      value: '46 ng/mL',
      pct: 76,
      color: '#f59e0b',
      status: 'Adequate Reserve',
      statusHi: 'पर्याप्त स्तर',
      statusGu: 'પર્યાપ્ત પ્રમાણ',
    },
    {
      title: 'Hemoglobin (CBC)',
      titleHi: 'हीमोग्लोबिन (CBC)',
      titleGu: 'હિમોગ્લોબિન (CBC)',
      value: '14.2 g/dL',
      pct: 85,
      color: '#f43f5e',
      status: 'Healthy Red Count',
      statusHi: 'स्वस्थ रक्त कोशिकाएं',
      statusGu: 'સ્વસ્થ કાઉન્ટ',
    },
  ];

  return (
    <section className={styles.smartReport3dSection} id="smart-reports">
      <div className={styles.ambientBackglow} aria-hidden="true" />

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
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
        </div>

        {/* 3D Isometric Showcase Grid */}
        <div className={styles.smart3dGrid}>
          {/* Left: 3D Smartphone Device Mockup with Real Photo */}
          <div className={styles.phone3dStage}>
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
          </div>

          {/* Right: Interactive 3D Biomarker Dashboard */}
          <div className={styles.biomarkerDashboard}>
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

              <div className={styles.turnaroundBadge} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.38rem' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>4-Hour Turnaround</span>
              </div>
            </div>

            {/* 4 Circular Animated SVG Gauges */}
            <div className={styles.biomarkerGaugesGrid}>
              {biomarkerMetrics.map((gauge, idx) => {
                const radius = 35;
                const circumference = 2 * Math.PI * radius;
                const strokeDash = (gauge.pct / 100) * circumference;

                return (
                  <div key={idx} className={styles.gaugeBlock}>
                    <div className={styles.gaugeSvgContainer}>
                      <svg
                        viewBox="0 0 84 84"
                        style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}
                      >
                        <circle
                          cx="42"
                          cy="42"
                          r={radius}
                          fill="transparent"
                          stroke="rgba(255, 255, 255, 0.08)"
                          strokeWidth="5.5"
                        />
                        <circle
                          cx="42"
                          cy="42"
                          r={radius}
                          fill="transparent"
                          stroke={gauge.color}
                          strokeWidth="5.5"
                          strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
                          strokeLinecap="round"
                          style={{
                            transition: 'stroke-dasharray 1s ease',
                          }}
                        />
                      </svg>
                      <div className={styles.gaugeValueText}>{gauge.value}</div>
                    </div>

                    <div className={styles.gaugeTitleText}>
                      {language === 'en'
                        ? gauge.title
                        : language === 'hi'
                        ? gauge.titleHi
                        : gauge.titleGu}
                    </div>

                    <div className={styles.gaugeStatusPill} style={{ color: gauge.color }}>
                      {language === 'en'
                        ? gauge.status
                        : language === 'hi'
                        ? gauge.statusHi
                        : gauge.statusGu}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3-Step Doorstep Timeline */}
            <div className={styles.timelineTitle}>
              {language === 'en'
                ? 'Seamless 3-Step Diagnostic Flow'
                : language === 'hi'
                ? 'सरल 3-चरणीय डायग्नोस्टिक प्रक्रिया'
                : 'સરળ 3-સ્ટેપ લેબ ટેસ્ટિંગ પ્રક્રિયા'}
            </div>

            <div className={styles.timelineRow}>
              {/* Step 1 */}
              <div className={styles.timelineStepCard}>
                <div className={styles.stepNumberBadge}>1</div>
                <div className={styles.stepHeading}>
                  {language === 'en'
                    ? '30-Min Doorstep Pickup'
                    : language === 'hi'
                    ? '30 मिनट में घर पर पिकअप'
                    : '30 મિનિટમાં ઘરબેઠા સેમ્પલ'}
                </div>
                <div className={styles.stepDescription}>
                  {language === 'en'
                    ? 'Certified NABL phlebotomist collects blood samples safely at home.'
                    : language === 'hi'
                    ? 'प्रमाणित फ्लेबोटोमिस्ट घर आकर सुरक्षित नमूना एकत्र करते हैं।'
                    : 'ટ્રેઇન્ડ ટેકનિશિયન તમારા ઘરે આવીને સેમ્પલ કલેક્ટ કરે છે.'}
                </div>
              </div>

              {/* Step 2 */}
              <div className={styles.timelineStepCard}>
                <div className={styles.stepNumberBadge}>2</div>
                <div className={styles.stepHeading}>
                  {language === 'en'
                    ? 'Automated Lab Analysis'
                    : language === 'hi'
                    ? 'पूर्ण स्वचालित लैब विश्लेषण'
                    : 'ઓટોમેટેડ ટેસ્ટિંગ એનાલિસિસ'}
                </div>
                <div className={styles.stepDescription}>
                  {language === 'en'
                    ? 'Processed on high-throughput robotic analyzers with double-verification.'
                    : language === 'hi'
                    ? 'रोबोटिक मशीनों द्वारा डबल-वेरिफिकेशन के साथ सटीक परीक्षण।'
                    : 'અદ્યતન રોબોટિક મશીનો દ્વારા ચોક્કસ લેબ વિશ્લેષણ.'}
                </div>
              </div>

              {/* Step 3 */}
              <div className={styles.timelineStepCard}>
                <div className={styles.stepNumberBadge}>3</div>
                <div className={styles.stepHeading}>
                  {language === 'en'
                    ? 'WhatsApp PDF in 4 Hours'
                    : language === 'hi'
                    ? '4 घंटे में व्हाट्सएप रिपोर्ट'
                    : '4 કલાકમાં WhatsApp રિપોર્ટ'}
                </div>
                <div className={styles.stepDescription}>
                  {language === 'en'
                    ? 'Digital smart PDF delivered to WhatsApp with doctor explanation notes.'
                    : language === 'hi'
                    ? 'डॉक्टर के सुझावों के साथ सीधे आपके फोन पर डिजिटल रिपोर्ट।'
                    : 'ડૉક્ટર અભિપ્રાય અને QR વેરિફિકેશન સાથે સીધો રિપોર્ટ.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

