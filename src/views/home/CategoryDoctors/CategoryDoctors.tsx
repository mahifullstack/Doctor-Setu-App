'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Speciality, Doctor } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import styles from './CategoryDoctors.module.css';

interface CategoryDoctorsProps {
  specialities: Speciality[];
  allDoctors: Doctor[];
  onBookDoctor: (doctor: Doctor) => void;
}

export const CategoryDoctors: React.FC<CategoryDoctorsProps> = ({
  specialities,
  allDoctors,
  onBookDoctor,
}) => {
  const { language } = useLanguage();
  const [activeDeptSlug, setActiveDeptSlug] = useState<string>(
    specialities[0]?.slug || 'cardiology'
  );
  const [activeSymptom, setActiveSymptom] = useState<string>('All');
  const [consultModes, setConsultModes] = useState<Record<string, 'video' | 'clinic'>>({});

  // Active department object
  const activeDept = useMemo(() => {
    return specialities.find((s) => s.slug === activeDeptSlug) || specialities[0];
  }, [specialities, activeDeptSlug]);

  // Filter doctors for the active department and symptom
  const filteredDoctors = useMemo(() => {
    return allDoctors.filter((doc) => {
      const matchDept = doc.specialtySlug === activeDeptSlug;
      if (!matchDept) return false;

      if (activeSymptom === 'All') return true;
      return doc.symptoms.includes(activeSymptom);
    });
  }, [allDoctors, activeDeptSlug, activeSymptom]);

  const handleSelectDept = (slug: string) => {
    setActiveDeptSlug(slug);
    setActiveSymptom('All');
  };

  const handleToggleConsultMode = (doctorId: string, mode: 'video' | 'clinic') => {
    setConsultModes((prev) => ({
      ...prev,
      [doctorId]: mode,
    }));
  };

  return (
    <section className={styles.departmentSection} id="doctor-booking">
      <div className={styles.ambientHalo}></div>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span>🩺</span>
            <span>
              {language === 'en'
                ? 'DEPARTMENT-WISE SPECIALIST CLINICS'
                : 'विभाग अनुसार विशेषज्ञ डॉक्टर्स'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Find Specialists by <span>Clinical Department</span>
              </>
            ) : (
              <>
                रोग व विभाग अनुसार <span>सर्वश्रेष्ठ डॉक्टर चुनें</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Select your medical department to instantly explore verified specialists, live availability countdowns, and transparent fees.'
              : 'अपने रोग के अनुसार विभाग चुनें और तुरंत सत्यापित विशेषज्ञ डॉक्टरों की उपलब्धता, फीस और अपॉइंटमेंट स्लॉट देखें।'}
          </p>
        </div>

        {/* 1. Interactive Department Rail Selector */}
        <div className={styles.departmentRailWrapper}>
          <div className={styles.departmentRail}>
            {specialities.map((dept) => {
              const isActive = dept.slug === activeDeptSlug;
              return (
                <button
                  key={dept.id}
                  type="button"
                  className={`${styles.deptTabButton} ${isActive ? styles.active : ''}`}
                  onClick={() => handleSelectDept(dept.slug)}
                >
                  <span className={styles.deptTabIcon}>{dept.icon}</span>
                  <div className={styles.deptTabInfo}>
                    <span className={styles.deptTabName}>
                      {language === 'en' ? dept.title : dept.titleHi}
                    </span>
                    <span className={styles.deptTabBadge}>
                      <span className={styles.liveDotSmall}></span>
                      <span>
                        {dept.onlineCount}{' '}
                        {language === 'en' ? 'Online Now' : 'ऑनलाइन'}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Department Intelligence Hub */}
        {activeDept && (
          <div className={styles.deptIntelligenceBar}>
            <div className={styles.deptHeaderContent}>
              <h3>
                <span>{activeDept.icon}</span>
                <span>
                  {language === 'en' ? activeDept.title : activeDept.titleHi} Department
                </span>
              </h3>
              <p>{activeDept.description}</p>
            </div>

            <div className={styles.deptTelemetryTags}>
              <div className={styles.telemetryChip}>
                <span>👨‍⚕️</span>
                <span>
                  {activeDept.doctorsCount}+{' '}
                  {language === 'en' ? 'Verified Specialists' : 'सत्यापित डॉक्टर्स'}
                </span>
              </div>

              <div className={styles.telemetryChip}>
                <span>⚡</span>
                <span>
                  {language === 'en' ? 'Avg. Wait: ' : 'औसत समय: '}
                  {activeDept.avgWaitTime}
                </span>
              </div>

              <div className={styles.telemetryChip}>
                <span>🧪</span>
                <span>{language === 'en' ? 'Home Lab Available' : 'होम लैब टेस्ट उपलब्ध'}</span>
              </div>
            </div>

            {/* Symptoms Quick Filter Chips */}
            <div className={styles.symptomsFilterGroup}>
              <span className={styles.symptomsLabel}>
                <span>🎯</span>
                <span>{language === 'en' ? 'Common Conditions:' : 'सामान्य लक्षण:'}</span>
              </span>

              <button
                type="button"
                className={`${styles.symptomChip} ${activeSymptom === 'All' ? styles.active : ''}`}
                onClick={() => setActiveSymptom('All')}
              >
                {language === 'en' ? 'All Doctors' : 'सभी डॉक्टर्स'}
              </button>

              {activeDept.symptoms.map((symptom, idx) => (
                <button
                  key={`symp-${idx}`}
                  type="button"
                  className={`${styles.symptomChip} ${
                    activeSymptom === symptom ? styles.active : ''
                  }`}
                  onClick={() => setActiveSymptom(symptom)}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 3. Innovative Doctor Verification Pass Cards Deck */}
        <div className={styles.doctorsDeckGrid}>
          {filteredDoctors.map((doctor) => {
            const currentMode = consultModes[doctor.id] || 'video';
            const fee =
              currentMode === 'video'
                ? doctor.videoConsult.fee
                : doctor.clinicVisit.fee;
            const nextSlot =
              currentMode === 'video'
                ? doctor.videoConsult.nextSlot
                : doctor.clinicVisit.nextSlot;

            return (
              <div key={doctor.id} className={styles.doctorPassCard}>
                {/* Top Verification Ribbon */}
                <div className={styles.cardTopRibbon}>
                  <div className={styles.verifiedShield}>
                    <span>🛡️</span>
                    <span>
                      {language === 'en' ? 'VERIFIED SPECIALIST' : 'सत्यापित विशेषज्ञ'}
                    </span>
                  </div>
                  <div className={styles.experienceBadge}>
                    <span>{doctor.experienceYears}+ Yrs Exp</span>
                  </div>
                </div>

                {/* Profile Header */}
                <div className={styles.doctorProfileHeader}>
                  <div className={styles.doctorPhotoFrame}>
                    {doctor.image ? (
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        width={90}
                        height={90}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '2.5rem',
                        }}
                      >
                        {doctor.avatarIcon}
                      </div>
                    )}
                    {doctor.availableToday && <span className={styles.cardLiveIndicator}></span>}
                  </div>

                  <div className={styles.doctorInfoMain}>
                    <h4 className={styles.doctorName}>{doctor.name}</h4>
                    <p className={styles.doctorSpecialtyTitle}>{doctor.specialty}</p>
                    <p className={styles.doctorHospitalName}>
                      <span>🏥</span>
                      <span>{doctor.hospital}</span>
                    </p>

                    <div className={styles.ratingRow}>
                      <span className={styles.starIcon}>★</span>
                      <span>{doctor.rating}</span>
                      <span className={styles.reviewsCount}>
                        ({doctor.reviewsCount}+ {language === 'en' ? 'reviews' : 'समीक्षा'})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body - Dual Consultation Mode Switcher */}
                <div className={styles.cardBody}>
                  <div className={styles.consultModeTabs}>
                    <button
                      type="button"
                      className={`${styles.modeTabBtn} ${
                        currentMode === 'video' ? styles.activeMode : ''
                      }`}
                      onClick={() => handleToggleConsultMode(doctor.id, 'video')}
                    >
                      <span className={styles.modeTabTitle}>
                        <span>🎥</span>
                        <span>{language === 'en' ? 'Video Call' : 'वीडियो कॉल'}</span>
                      </span>
                      <span className={styles.modeTabFee}>₹{doctor.videoConsult.fee}</span>
                    </button>

                    <button
                      type="button"
                      className={`${styles.modeTabBtn} ${
                        currentMode === 'clinic' ? styles.activeMode : ''
                      }`}
                      onClick={() => handleToggleConsultMode(doctor.id, 'clinic')}
                    >
                      <span className={styles.modeTabTitle}>
                        <span>🏥</span>
                        <span>{language === 'en' ? 'In-Clinic' : 'क्लीनिक विज़िट'}</span>
                      </span>
                      <span className={styles.modeTabFee}>₹{doctor.clinicVisit.fee}</span>
                    </button>
                  </div>

                  {/* Next Available Slot Countdown Indicator */}
                  <div className={styles.liveSlotAlert}>
                    <span className={styles.slotLabel}>
                      <span>⚡</span>{' '}
                      {language === 'en' ? 'Next Slot Available:' : 'उपलब्ध स्लॉट:'}
                    </span>
                    <span className={styles.slotTime}>{nextSlot}</span>
                  </div>

                  {/* Symptoms handled tags */}
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {doctor.symptoms.slice(0, 3).map((sym, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          fontSize: '0.72rem',
                          background: '#f1f5f9',
                          color: '#475569',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px',
                          fontWeight: 600,
                        }}
                      >
                        #{sym}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className={styles.doctorCardFooter}>
                  <div className={styles.feePreviewBlock}>
                    <span className={styles.feePreviewLabel}>
                      {currentMode === 'video'
                        ? language === 'en'
                          ? 'Video Fee'
                          : 'वीडियो फीस'
                        : language === 'en'
                        ? 'Clinic Fee'
                        : 'क्लीनिक फीस'}
                    </span>
                    <span className={styles.feePreviewAmount}>₹{fee}</span>
                  </div>

                  <button
                    type="button"
                    className={styles.bookDoctorBtn}
                    onClick={() => onBookDoctor(doctor)}
                  >
                    <span>{language === 'en' ? 'Book Slot' : 'स्लॉट बुक करें'}</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
