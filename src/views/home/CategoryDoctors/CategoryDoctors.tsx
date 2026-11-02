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

  // 1. Department / Specialty dropdown selection
  const [selectedDeptSlug, setSelectedDeptSlug] = useState<string>('all');

  // 2. Doctor text search query
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 3. "Explore More Doctors" toggle
  const [showAllDoctors, setShowAllDoctors] = useState<boolean>(false);

  // Filter Doctors based on selected department and search query
  const filteredDoctors = useMemo(() => {
    return allDoctors.filter((doc) => {
      // Filter by department dropdown
      if (selectedDeptSlug !== 'all' && doc.specialtySlug !== selectedDeptSlug) {
        return false;
      }

      // Filter by search text query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = doc.name.toLowerCase().includes(q);
        const matchSpecialty = doc.specialty.toLowerCase().includes(q);
        const matchHospital = doc.hospital.toLowerCase().includes(q);
        const matchCity = doc.city.toLowerCase().includes(q);
        const matchSymptoms = doc.symptoms.some((s) => s.toLowerCase().includes(q));
        if (!matchName && !matchSpecialty && !matchHospital && !matchCity && !matchSymptoms) {
          return false;
        }
      }

      return true;
    });
  }, [allDoctors, selectedDeptSlug, searchQuery]);

  // Display exactly 4 doctors (or all if expanded)
  const displayedDoctors = showAllDoctors ? filteredDoctors : filteredDoctors.slice(0, 4);

  return (
    <section className={styles.departmentSection} id="doctor-booking">
      <div className={styles.ambientHalo}></div>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span>🛡️</span>
            <span>
              {language === 'en'
                ? 'VERIFIED SPECIALIST DOCTORS'
                : language === 'hi'
                ? 'सत्यापित विशेषज्ञ डॉक्टर्स'
                : 'પ્રમાણિત નિષ્ણાત તબીબો'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Verified Doctors & <span>Specialists</span>
              </>
            ) : language === 'hi' ? (
              <>
                सत्यापित <span>विशेषज्ञ डॉक्टर्स</span>
              </>
            ) : (
              <>
                પ્રમાણિત <span>નિષ્ણાત તબીબો</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Find top verified doctors for in-clinic visits with guaranteed zero waiting time & transparent consultation fees.'
              : language === 'hi'
              ? 'क्लिनिक विज़िट के लिए शीर्ष विशेषज्ञ डॉक्टरों से परामर्श करें। बिना किसी प्रतीक्षा के तुरंत स्लॉट बुक करें।'
              : 'કોઈપણ લાઈન વગર ક્લિનિક મુલાકાત માટે વિશ્વસનીય નિષ્ણાત તબીબો સાથે એપોઇન્ટમેન્ટ બુક કરો.'}
          </p>
        </div>

        {/* 1. Dedicated Doctor Search Bar */}
        <div className={styles.doctorSearchWrapper}>
          {/* Left Doctor Tag Badge */}
          <div className={styles.doctorBadgePill}>
            <span>👨‍⚕️</span>
            <span>{language === 'en' ? 'Doctors' : language === 'hi' ? 'डॉक्टर्स' : 'ડૉક્ટર્સ'}</span>
            <span className={styles.doctorCountBadge}>{allDoctors.length}+</span>
          </div>

          {/* Search Box with Department Dropdown */}
          <div className={styles.searchBoxInner}>
            <div className={styles.deptDropdownWrap}>
              <select
                className={styles.deptSelectDropdown}
                value={selectedDeptSlug}
                onChange={(e) => setSelectedDeptSlug(e.target.value)}
                aria-label="Select Clinical Department"
              >
                <option value="all">
                  {language === 'en'
                    ? '🏥 All Departments'
                    : language === 'hi'
                    ? '🏥 सभी विभाग'
                    : '🏥 બધા વિભાગો'}
                </option>
                {specialities.map((dept) => (
                  <option key={dept.id} value={dept.slug}>
                    {dept.icon} {language === 'en' ? dept.title : dept.titleHi} ({dept.onlineCount}{' '}
                    {language === 'en' ? 'Online' : 'ઓનલાઇન'})
                  </option>
                ))}
              </select>
              <span className={styles.dropdownArrow}>▼</span>
            </div>

            {/* Search text input */}
            <div className={styles.searchInputWrap}>
              <span className={styles.searchIconLens}>🔍</span>
              <input
                type="text"
                className={styles.searchInput}
                placeholder={
                  language === 'en'
                    ? 'Search doctor by name, clinic, hospital, or symptoms (e.g. Chest pain, Fever)...'
                    : language === 'hi'
                    ? 'डॉक्टर, क्लिनिक, अस्पताल या बीमारी खोजें...'
                    : 'ડૉક્ટર, ક્લિનિક, હોસ્પિટલ અથવા લક્ષણો શોધો...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <button type="button" className={styles.searchActionBtn}>
              <span>{language === 'en' ? 'Search Doctors' : language === 'hi' ? 'खोजें' : 'શોધો'}</span>
            </button>
          </div>
        </div>

        {/* 2. Exactly 4 Verified Doctor Cards (NO VIDEO CALL) */}
        <div className={styles.doctorsDeckGrid}>
          {displayedDoctors.map((doctor) => {
            const clinicFee = doctor.clinicVisit?.fee || doctor.consultationFee;
            const nextSlot = doctor.clinicVisit?.nextSlot || doctor.nextSlotTime;
            const clinicName = doctor.clinicVisit?.clinicName || doctor.hospital;
            const clinicAddress = doctor.clinicVisit?.address || doctor.city;

            return (
              <div key={doctor.id} className={styles.doctorPassCard}>
                {/* Top Verification Ribbon */}
                <div className={styles.cardTopRibbon}>
                  <div className={styles.verifiedShield}>
                    <span>🛡️</span>
                    <span>
                      {language === 'en'
                        ? 'VERIFIED SPECIALIST'
                        : language === 'hi'
                        ? 'सत्यापित डॉक्टर'
                        : 'પ્રમાણિત ડૉક્ટર'}
                    </span>
                  </div>
                  <div className={styles.experienceBadge}>
                    <span>{doctor.experienceYears}+ Yrs Exp</span>
                  </div>
                </div>

                {/* Doctor Profile Header */}
                <div className={styles.doctorProfileHeader}>
                  <div className={styles.doctorPhotoFrame}>
                    {doctor.image ? (
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        width={82}
                        height={82}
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
                          fontSize: '2.4rem',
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
                        ({doctor.reviewsCount}+ {language === 'en' ? 'reviews' : 'સમીક્ષાઓ'})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body - Dedicated In-Clinic Details (NO VIDEO CALL) */}
                <div className={styles.cardBody}>
                  <div className={styles.clinicLocationInfo}>
                    <div className={styles.clinicNameLine}>
                      <span>🏥</span>
                      <span>{clinicName}</span>
                    </div>
                    <div className={styles.clinicAddressLine}>📍 {clinicAddress}</div>
                  </div>

                  {/* Next Available Slot */}
                  <div className={styles.liveSlotAlert}>
                    <span className={styles.slotLabel}>
                      <span>⚡</span>{' '}
                      {language === 'en'
                        ? 'Next Available Slot:'
                        : language === 'hi'
                        ? 'उपलब्ध स्लॉट:'
                        : 'ઉપલબ્ધ સ્લોટ:'}
                    </span>
                    <span className={styles.slotTime}>{nextSlot}</span>
                  </div>

                  {/* Symptoms Treated Tags */}
                  <div className={styles.symptomsTagRow}>
                    {doctor.symptoms.slice(0, 3).map((sym, sIdx) => (
                      <span key={sIdx} className={styles.symptomTag}>
                        #{sym}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className={styles.doctorCardFooter}>
                  <div className={styles.feePreviewBlock}>
                    <span className={styles.feePreviewLabel}>
                      {language === 'en'
                        ? 'Consultation Fee'
                        : language === 'hi'
                        ? 'परामर्श फीस'
                        : 'કન્સલ્ટેશન ફી'}
                    </span>
                    <span className={styles.feePreviewAmount}>₹{clinicFee}</span>
                  </div>

                  <button
                    type="button"
                    className={styles.bookDoctorBtn}
                    onClick={() => onBookDoctor(doctor)}
                  >
                    <span>
                      {language === 'en'
                        ? 'Book Slot'
                        : language === 'hi'
                        ? 'स्लॉट बुक करें'
                        : 'સ્લોટ બુક કરો'}
                    </span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Explore More Doctors Button */}
        <div className={styles.exploreMoreWrap}>
          <button
            type="button"
            className={styles.exploreMoreBtn}
            onClick={() => setShowAllDoctors(!showAllDoctors)}
          >
            <span>
              {showAllDoctors
                ? language === 'en'
                  ? 'Show Less Doctors ↑'
                  : 'ઓછા ડૉક્ટર્સ જુઓ ↑'
                : language === 'en'
                ? `Explore More Doctors (${allDoctors.length}+ Specialists) →`
                : language === 'hi'
                ? `और अधिक डॉक्टर्स देखें (${allDoctors.length}+) →`
                : `વધુ ડૉક્ટર્સ જુઓ (${allDoctors.length}+ નિષ્ણાતો) →`}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
