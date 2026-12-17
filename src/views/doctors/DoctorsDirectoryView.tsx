'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Doctor, Speciality } from '@/models';
import type { Language } from '@/models/language';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslatedMap } from '@/lib/useTranslateTexts';
import { BookingModal } from '@/views/components/BookingModal/BookingModal';
import { CityFilterDropdown } from '@/views/components/CityFilterDropdown/CityFilterDropdown';
import styles from './DoctorsDirectory.module.css';

interface DoctorsDirectoryViewProps {
  initialDoctors: Doctor[];
  specialities: Speciality[];
  cities: string[];
}

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    sortRecommended: string;
    sortRating: string;
    sortFeeAsc: string;
    sortFeeDesc: string;
    sortExperience: string;
    showFilters: string;
    hideFilters: string;
    filters: string;
    resetAll: string;
    verificationStatus: string;
    allDoctors: string;
    verifiedOnly: string;
    notVerified: string;
    categorySpecialty: string;
    allCategories: string;
    city: string;
    allCities: string;
    searchCityPlaceholder: string;
    noCityMatch: string;
    consultMode: string;
    anyMode: string;
    clinicVisit: string;
    videoConsult: string;
    clinicAndVideo: string;
    availability: string;
    availableToday: string;
    maxFee: string;
    anyFee: string;
    under500: string;
    under1000: string;
    under1500: string;
    minRating: string;
    anyRating: string;
    rating45: string;
    rating40: string;
    rating30: string;
    rating20: string;
    updating: string;
    showingOf: (shown: number, total: number) => string;
    emptyTitle: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    yrsExp: string;
    reviews: string;
    today: string;
    profile: string;
    bookNow: string;
    prev: string;
    next: string;
    pageOf: (page: number, totalPages: number) => string;
  }
> = {
  en: {
    title: 'Book a Doctor Appointment',
    subtitle:
      'Search specialists by name, symptom, clinic, or filter by verification, category, city, and consultation fee.',
    searchPlaceholder: 'Search doctor name, specialty, clinic, city, or symptom...',
    clearSearch: 'Clear search',
    sortRecommended: 'Sort: Recommended',
    sortRating: 'Sort: Highest Rated',
    sortFeeAsc: 'Sort: Fee Low to High',
    sortFeeDesc: 'Sort: Fee High to Low',
    sortExperience: 'Sort: Most Experienced',
    showFilters: 'Filters',
    hideFilters: 'Hide Filters',
    filters: 'Filters',
    resetAll: 'Reset All',
    verificationStatus: 'Verification Status',
    allDoctors: 'All Doctors',
    verifiedOnly: 'Verified Doctors Only',
    notVerified: 'Not Verified',
    categorySpecialty: 'Category / Specialty',
    allCategories: 'All Categories',
    city: 'City',
    allCities: 'All Cities',
    searchCityPlaceholder: 'Search city...',
    noCityMatch: 'No cities found',
    consultMode: 'Consultation Mode',
    anyMode: 'Any Mode',
    clinicVisit: 'In-Clinic Visit',
    videoConsult: 'Video / Online Consult',
    clinicAndVideo: 'Clinic & Video',
    availability: 'Availability',
    availableToday: 'Available Today',
    maxFee: 'Max Consultation Fee',
    anyFee: 'Any Fee',
    under500: 'Under ₹500',
    under1000: 'Under ₹1,000',
    under1500: 'Under ₹1,500',
    minRating: 'Minimum Rating',
    anyRating: 'Any Rating',
    rating45: '4.5★ & above',
    rating40: '4.0★ & above',
    rating30: '3.0★ & above',
    rating20: '2.0★ & above',
    updating: 'Updating doctors...',
    showingOf: (shown, total) => `Showing ${shown} of ${total} doctors`,
    emptyTitle: 'No doctors match your selected filters.',
    verifiedBadge: '✓ Verified',
    unverifiedBadge: 'Not Verified',
    yrsExp: 'yrs exp',
    reviews: 'reviews',
    today: 'Today',
    profile: 'Profile',
    bookNow: 'Book Now',
    prev: '‹ Prev',
    next: 'Next ›',
    pageOf: (page, totalPages) => `Page ${page} of ${totalPages}`,
  },
  hi: {
    title: 'डॉक्टर अपॉइंटमेंट बुक करें',
    subtitle:
      'नाम, लक्षण, क्लिनिक से विशेषज्ञ खोजें या सत्यापन, श्रेणी, शहर और परामर्श शुल्क के अनुसार फ़िल्टर करें।',
    searchPlaceholder: 'डॉक्टर का नाम, विशेषज्ञता, क्लिनिक, शहर या लक्षण खोजें...',
    clearSearch: 'खोज साफ़ करें',
    sortRecommended: 'क्रम: अनुशंसित',
    sortRating: 'क्रम: उच्चतम रेटिंग',
    sortFeeAsc: 'क्रम: कम से अधिक शुल्क',
    sortFeeDesc: 'क्रम: अधिक से कम शुल्क',
    sortExperience: 'क्रम: सर्वाधिक अनुभवी',
    showFilters: 'फ़िल्टर',
    hideFilters: 'फ़िल्टर छिपाएं',
    filters: 'फ़िल्टर',
    resetAll: 'सभी रीसेट करें',
    verificationStatus: 'सत्यापन स्थिति',
    allDoctors: 'सभी डॉक्टर',
    verifiedOnly: 'केवल सत्यापित डॉक्टर',
    notVerified: 'असत्यापित',
    categorySpecialty: 'श्रेणी / विशेषज्ञता',
    allCategories: 'सभी श्रेणियां',
    city: 'शहर',
    allCities: 'सभी शहर',
    searchCityPlaceholder: 'शहर खोजें...',
    noCityMatch: 'कोई शहर नहीं मिला',
    consultMode: 'परामर्श मोड',
    anyMode: 'कोई भी मोड',
    clinicVisit: 'क्लिनिक विज़िट',
    videoConsult: 'वीडियो / ऑनलाइन परामर्श',
    clinicAndVideo: 'क्लिनिक और वीडियो',
    availability: 'उपलब्धता',
    availableToday: 'आज उपलब्ध',
    maxFee: 'अधिकतम परामर्श शुल्क',
    anyFee: 'कोई भी शुल्क',
    under500: '₹500 से कम',
    under1000: '₹1,000 से कम',
    under1500: '₹1,500 से कम',
    minRating: 'न्यूनतम रेटिंग',
    anyRating: 'कोई भी रेटिंग',
    rating45: '4.5★ और अधिक',
    rating40: '4.0★ और अधिक',
    rating30: '3.0★ और अधिक',
    rating20: '2.0★ और अधिक',
    updating: 'डॉक्टर अपडेट हो रहे हैं...',
    showingOf: (shown, total) => `${total} में से ${shown} डॉक्टर दिखाए जा रहे हैं`,
    emptyTitle: 'आपके चुने हुए फ़िल्टर से कोई डॉक्टर नहीं मिला।',
    verifiedBadge: '✓ सत्यापित',
    unverifiedBadge: 'असत्यापित',
    yrsExp: 'वर्ष अनुभव',
    reviews: 'समीक्षाएं',
    today: 'आज',
    profile: 'प्रोफ़ाइल',
    bookNow: 'बुक करें',
    prev: '‹ पिछला',
    next: 'अगला ›',
    pageOf: (page, totalPages) => `पृष्ठ ${page} / ${totalPages}`,
  },
  gu: {
    title: 'ડૉક્ટર એપોઇન્ટમેન્ટ બુક કરો',
    subtitle:
      'નામ, લક્ષણ, ક્લિનિક દ્વારા નિષ્ણાત શોધો અથવા ચકાસણી, શ્રેણી, શહેર અને ફી મુજબ ફિલ્ટર કરો.',
    searchPlaceholder: 'ડૉક્ટરનું નામ, વિશેષતા, ક્લિનિક, શહેર અથવા લક્ષણ શોધો...',
    clearSearch: 'શોધ સાફ કરો',
    sortRecommended: 'ક્રમ: ભલામણ કરેલ',
    sortRating: 'ક્રમ: સૌથી વધુ રેટિંગ',
    sortFeeAsc: 'ક્રમ: ઓછી થી વધુ ફી',
    sortFeeDesc: 'ક્રમ: વધુ થી ઓછી ફી',
    sortExperience: 'ક્રમ: સૌથી વધુ અનુભવી',
    showFilters: 'ફિલ્ટર્સ',
    hideFilters: 'ફિલ્ટર્સ છુપાવો',
    filters: 'ફિલ્ટર્સ',
    resetAll: 'બધું રીસેટ કરો',
    verificationStatus: 'ચકાસણી સ્થિતિ',
    allDoctors: 'બધા ડૉક્ટરો',
    verifiedOnly: 'ફક્ત પ્રમાણિત ડૉક્ટરો',
    notVerified: 'અપ્રમાણિત',
    categorySpecialty: 'શ્રેણી / વિશેષતા',
    allCategories: 'બધી શ્રેણીઓ',
    city: 'શહેર',
    allCities: 'બધા શહેરો',
    searchCityPlaceholder: 'શહેર શોધો...',
    noCityMatch: 'કોઈ શહેર મળ્યું નથી',
    consultMode: 'પરામર્શ મોડ',
    anyMode: 'કોઈપણ મોડ',
    clinicVisit: 'ક્લિનિક મુલાકાત',
    videoConsult: 'વીડિયો / ઓનલાઈન પરામર્શ',
    clinicAndVideo: 'ક્લિનિક અને વીડિયો',
    availability: 'ઉપલબ્ધતા',
    availableToday: 'આજે ઉપલબ્ધ',
    maxFee: 'મહત્તમ પરામર્શ ફી',
    anyFee: 'કોઈપણ ફી',
    under500: '₹500 થી ઓછી',
    under1000: '₹1,000 થી ઓછી',
    under1500: '₹1,500 થી ઓછી',
    minRating: 'ન્યૂનતમ રેટિંગ',
    anyRating: 'કોઈપણ રેટિંગ',
    rating45: '4.5★ અને વધુ',
    rating40: '4.0★ અને વધુ',
    rating30: '3.0★ અને વધુ',
    rating20: '2.0★ અને વધુ',
    updating: 'ડૉક્ટરો અપડેટ થઈ રહ્યા છે...',
    showingOf: (shown, total) => `${total} માંથી ${shown} ડૉક્ટરો બતાવે છે`,
    emptyTitle: 'તમારા પસંદ કરેલા ફિલ્ટર્સ સાથે કોઈ ડૉક્ટર મળ્યા નથી.',
    verifiedBadge: '✓ પ્રમાણિત',
    unverifiedBadge: 'અપ્રમાણિત',
    yrsExp: 'વર્ષ અનુભવ',
    reviews: 'સમીક્ષાઓ',
    today: 'આજે',
    profile: 'પ્રોફાઇલ',
    bookNow: 'બુક કરો',
    prev: '‹ પાછળ',
    next: 'આગળ ›',
    pageOf: (page, totalPages) => `પૃષ્ઠ ${page} / ${totalPages}`,
  },
};

export const DoctorsDirectoryView: React.FC<DoctorsDirectoryViewProps> = ({
  initialDoctors,
  specialities,
  cities,
}) => {
  const { language } = useLanguage();
  const t = COPY[language];

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [department, setDepartment] = useState('all');
  const [city, setCity] = useState('all');
  const [consultType, setConsultType] = useState<'all' | 'clinic' | 'online'>('all');
  const [availableToday, setAvailableToday] = useState(false);
  const [maxFee, setMaxFee] = useState('0');
  const [minRating, setMinRating] = useState('0');
  const [sort, setSort] = useState('recommended');
  const [page, setPage] = useState(1);

  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors.slice(0, 8));
  const [total, setTotal] = useState(initialDoctors.length);
  const [totalPages, setTotalPages] = useState(Math.max(1, Math.ceil(initialDoctors.length / 8)));
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const dynamicTexts = useMemo(() => {
    const list: string[] = [...cities];
    for (const spec of specialities) {
      if (spec.title) list.push(spec.title);
    }
    for (const doc of doctors) {
      list.push(
        doc.name,
        doc.specialty,
        doc.qualification,
        doc.hospital,
        doc.city,
        doc.nextSlotTime
      );
    }
    return list;
  }, [cities, specialities, doctors]);

  const tr = useTranslatedMap(dynamicTexts);

  const isFirstRender = useRef(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const queryParamsString = useMemo(() => {
    const params = new URLSearchParams({
      q: debouncedQuery,
      department,
      verified: verifiedFilter,
      city,
      consultType,
      availableToday: String(availableToday),
      maxFee,
      minRating,
      sort,
      page: String(page),
      limit: '8',
    });
    return params.toString();
  }, [
    debouncedQuery,
    department,
    verifiedFilter,
    city,
    consultType,
    availableToday,
    maxFee,
    minRating,
    sort,
    page,
  ]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    let active = true;
    const loadDoctors = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/public/doctors?${queryParamsString}`);
        const json = (await res.json()) as {
          success: boolean;
          data: {
            doctors: Doctor[];
            total: number;
            totalPages: number;
          } | null;
        };
        if (active && json.success && json.data) {
          setDoctors(json.data.doctors);
          setTotal(json.data.total);
          setTotalPages(json.data.totalPages);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDoctors();
    return () => {
      active = false;
    };
  }, [queryParamsString]);

  const resetFilters = () => {
    setSearchQuery('');
    setDebouncedQuery('');
    setVerifiedFilter('all');
    setDepartment('all');
    setCity('all');
    setConsultType('all');
    setAvailableToday(false);
    setMaxFee('0');
    setMinRating('0');
    setSort('recommended');
    setPage(1);
  };

  return (
    <main id="main-content" tabIndex={-1} className={styles.pageWrap}>
      <div className={styles.inner}>
        <div className={styles.topHeader}>
          <h1 className={styles.pageTitle}>{t.title}</h1>
          <p className={styles.pageSubtitle}>{t.subtitle}</p>
        </div>

        {/* Top Search Bar */}
        <div className={styles.searchBarRow}>
          <div className={styles.searchInputWrap}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className={styles.searchInput}
              aria-label="Search doctors"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className={styles.clearSearchBtn}
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearch}
              >
                ✕
              </button>
            )}
          </div>

          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            aria-label="Sort doctors"
          >
            <option value="recommended">{t.sortRecommended}</option>
            <option value="rating">{t.sortRating}</option>
            <option value="fee_asc">{t.sortFeeAsc}</option>
            <option value="fee_desc">{t.sortFeeDesc}</option>
            <option value="experience">{t.sortExperience}</option>
          </select>

          <button
            type="button"
            className={styles.mobileFilterBtn}
            aria-expanded={mobileFiltersOpen}
            aria-controls="directory-filters"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            {mobileFiltersOpen ? t.hideFilters : t.showFilters}
          </button>
        </div>

        {/* Left Filters + Right Doctors Grid */}
        <div className={styles.layoutGrid}>
          <aside
            id="directory-filters"
            className={`${styles.filterSidebar} ${
              mobileFiltersOpen ? styles.filterSidebarOpen : ''
            }`}
          >
            <div className={styles.filterHeader}>
              <h2 className={styles.filterTitle}>{t.filters}</h2>
              <button type="button" className={styles.resetBtn} onClick={resetFilters}>
                {t.resetAll}
              </button>
            </div>

            {/* 1. Verification Status */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.verificationStatus}</div>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="verifiedFilter"
                  checked={verifiedFilter === 'all'}
                  onChange={() => {
                    setVerifiedFilter('all');
                    setPage(1);
                  }}
                />
                <span>{t.allDoctors}</span>
              </label>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="verifiedFilter"
                  checked={verifiedFilter === 'verified'}
                  onChange={() => {
                    setVerifiedFilter('verified');
                    setPage(1);
                  }}
                />
                <span>{t.verifiedOnly}</span>
              </label>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="verifiedFilter"
                  checked={verifiedFilter === 'unverified'}
                  onChange={() => {
                    setVerifiedFilter('unverified');
                    setPage(1);
                  }}
                />
                <span>{t.notVerified}</span>
              </label>
            </div>

            {/* 2. Category / Specialty */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.categorySpecialty}</div>
              <div className={styles.categoryList}>
                <label className={styles.optionRow}>
                  <input
                    type="radio"
                    name="departmentFilter"
                    checked={department === 'all'}
                    onChange={() => {
                      setDepartment('all');
                      setPage(1);
                    }}
                  />
                  <span>{t.allCategories}</span>
                </label>
                {specialities.map((spec) => (
                  <label key={spec.id} className={styles.optionRow}>
                    <input
                      type="radio"
                      name="departmentFilter"
                      checked={department === spec.slug}
                      onChange={() => {
                        setDepartment(spec.slug);
                        setPage(1);
                      }}
                    />
                    <span>{language === 'hi' && spec.titleHi ? spec.titleHi : tr(spec.title)}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. City */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.city}</div>
              <CityFilterDropdown
                cities={cities}
                value={city}
                onChange={(nextCity) => {
                  setCity(nextCity);
                  setPage(1);
                }}
                allCitiesLabel={t.allCities}
                searchPlaceholder={t.searchCityPlaceholder}
                noMatchLabel={t.noCityMatch}
                translateCity={tr}
              />
            </div>

            {/* 4. Consultation Type */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.consultMode}</div>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="consultType"
                  checked={consultType === 'all'}
                  onChange={() => {
                    setConsultType('all');
                    setPage(1);
                  }}
                />
                <span>{t.anyMode}</span>
              </label>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="consultType"
                  checked={consultType === 'clinic'}
                  onChange={() => {
                    setConsultType('clinic');
                    setPage(1);
                  }}
                />
                <span>{t.clinicVisit}</span>
              </label>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="consultType"
                  checked={consultType === 'online'}
                  onChange={() => {
                    setConsultType('online');
                    setPage(1);
                  }}
                />
                <span>{t.videoConsult}</span>
              </label>
            </div>

            {/* 5. Availability */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.availability}</div>
              <label className={styles.optionRow}>
                <input
                  type="checkbox"
                  checked={availableToday}
                  onChange={(e) => {
                    setAvailableToday(e.target.checked);
                    setPage(1);
                  }}
                />
                <span>{t.availableToday}</span>
              </label>
            </div>

            {/* 6. Consultation Fee */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.maxFee}</div>
              <select
                className={styles.filterSelect}
                value={maxFee}
                onChange={(e) => {
                  setMaxFee(e.target.value);
                  setPage(1);
                }}
              >
                <option value="0">{t.anyFee}</option>
                <option value="500">{t.under500}</option>
                <option value="1000">{t.under1000}</option>
                <option value="1500">{t.under1500}</option>
              </select>
            </div>

            {/* 7. Minimum Rating */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.minRating}</div>
              <select
                className={styles.filterSelect}
                value={minRating}
                onChange={(e) => {
                  setMinRating(e.target.value);
                  setPage(1);
                }}
              >
                <option value="0">{t.anyRating}</option>
                <option value="4.5">{t.rating45}</option>
                <option value="4">{t.rating40}</option>
                <option value="3">{t.rating30}</option>
                <option value="2">{t.rating20}</option>
              </select>
            </div>
          </aside>

          {/* Right Side: Doctor Cards */}
          <section className={styles.resultsCol}>
            <div className={styles.resultsBar}>
              <span className={styles.resultsCount} role="status">
                {loading ? t.updating : t.showingOf(doctors.length, total)}
              </span>
            </div>

            {doctors.length === 0 ? (
              <div className={styles.emptyCard}>
                <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{t.emptyTitle}</p>
                <button type="button" className={styles.btnPrimary} onClick={resetFilters}>
                  {t.resetAll}
                </button>
              </div>
            ) : (
              <div className={styles.doctorsGrid}>
                {doctors.map((doc) => (
                  <article key={doc.id} className={styles.doctorCard}>
                    <div>
                      <div className={styles.cardTop}>
                        <div className={styles.avatarBox}>
                          {doc.image ? (
                            <Image
                              src={doc.image}
                              alt={doc.name}
                              width={68}
                              height={68}
                              className={styles.avatarImg}
                            />
                          ) : (
                            <span>{doc.avatarIcon || '👨‍⚕️'}</span>
                          )}
                        </div>
                        <div className={styles.docMeta}>
                          <div className={styles.nameRow}>
                            <h3 className={styles.docName}>{tr(doc.name)}</h3>
                            {doc.isVerified ? (
                              <span className={styles.verifiedBadge}>{t.verifiedBadge}</span>
                            ) : (
                              <span className={styles.unverifiedBadge}>{t.unverifiedBadge}</span>
                            )}
                          </div>
                          <p className={styles.specialtyText}>{tr(doc.specialty)}</p>
                          <p className={styles.qualText}>
                            {tr(doc.qualification)} • {doc.experienceYears} {t.yrsExp}
                          </p>
                        </div>
                      </div>

                      <div className={styles.detailsBox}>
                        <div className={styles.detailLine}>
                          <span>🏥 {tr(doc.hospital)}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{tr(doc.city)}</span>
                        </div>
                        <div className={styles.detailLine}>
                          <span>
                            ⭐ {doc.rating.toFixed(1)} ({doc.reviewsCount} {t.reviews})
                          </span>
                          <span style={{ color: 'var(--text-muted)' }}>
                            {doc.videoConsult?.available && doc.clinicVisit?.available
                              ? t.clinicAndVideo
                              : doc.videoConsult?.available
                              ? t.videoConsult
                              : t.clinicVisit}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.feeBlock}>
                        <span className={styles.feeAmount}>₹{doc.consultationFee}</span>
                        <span className={styles.slotLabel}>
                          {doc.availableToday ? `${t.today} · ${tr(doc.nextSlotTime)}` : tr(doc.nextSlotTime)}
                        </span>
                      </div>
                      <div className={styles.cardActions}>
                        <Link
                          href={`/doctors/${doc.slug || doc.id}`}
                          className={styles.btnOutline}
                        >
                          {t.profile}
                        </Link>
                        <button
                          type="button"
                          className={styles.btnPrimary}
                          onClick={() => setSelectedDoctor(doc)}
                        >
                          {t.bookNow}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className={styles.paginationRow}>
                <button
                  type="button"
                  className={styles.btnOutline}
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  {t.prev}
                </button>
                <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                  {t.pageOf(page, totalPages)}
                </span>
                <button
                  type="button"
                  className={styles.btnOutline}
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  {t.next}
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
    </main>
  );
};
