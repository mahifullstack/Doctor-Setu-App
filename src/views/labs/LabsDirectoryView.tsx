'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Lab } from '@/models';
import type { Language } from '@/models/language';
import type { LabCategoryDTO } from '@/lib/lab-categories';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslatedMap } from '@/lib/useTranslateTexts';
import { LabBookingModal } from '@/views/components/LabBookingModal/LabBookingModal';
import { CityFilterDropdown } from '@/views/components/CityFilterDropdown/CityFilterDropdown';
import styles from '@/views/doctors/DoctorsDirectory.module.css';

interface LabsDirectoryViewProps {
  initialLabs: Lab[];
  categories: LabCategoryDTO[];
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
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortExperience: string;
    showFilters: string;
    hideFilters: string;
    filters: string;
    resetAll: string;
    verificationStatus: string;
    allLabs: string;
    verifiedOnly: string;
    notVerified: string;
    testCategory: string;
    allCategories: string;
    city: string;
    allCities: string;
    searchCityPlaceholder: string;
    noCityMatch: string;
    homeSampleCollection: string;
    freeHomePickup: string;
    maxStartingPrice: string;
    anyPrice: string;
    under300: string;
    under500: string;
    under1000: string;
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
    pickup: string;
    startsAt: string;
    reports: string;
    viewLab: string;
    bookTest: string;
    prev: string;
    next: string;
    pageOf: (page: number, totalPages: number) => string;
  }
> = {
  en: {
    title: 'Lab & Diagnostic Test Booking',
    subtitle:
      'Search diagnostic labs and pathology tests, filter by verification, test category, city, and home collection.',
    searchPlaceholder: 'Search lab name, test (CBC, Thyroid, HbA1c), or city...',
    clearSearch: 'Clear search',
    sortRecommended: 'Sort: Recommended',
    sortRating: 'Sort: Highest Rated',
    sortPriceAsc: 'Sort: Price Low to High',
    sortPriceDesc: 'Sort: Price High to Low',
    sortExperience: 'Sort: Most Experienced',
    showFilters: 'Filters',
    hideFilters: 'Hide Filters',
    filters: 'Filters',
    resetAll: 'Reset All',
    verificationStatus: 'Verification Status',
    allLabs: 'All Labs',
    verifiedOnly: 'Verified Labs Only',
    notVerified: 'Not Verified',
    testCategory: 'Test Category',
    allCategories: 'All Categories',
    city: 'City',
    allCities: 'All Cities',
    searchCityPlaceholder: 'Search city...',
    noCityMatch: 'No cities found',
    homeSampleCollection: 'Home Sample Collection',
    freeHomePickup: 'Free Home Pickup',
    maxStartingPrice: 'Max Starting Price',
    anyPrice: 'Any Price',
    under300: 'Under ₹300',
    under500: 'Under ₹500',
    under1000: 'Under ₹1,000',
    minRating: 'Minimum Rating',
    anyRating: 'Any Rating',
    rating45: '4.5★ & above',
    rating40: '4.0★ & above',
    rating30: '3.0★ & above',
    rating20: '2.0★ & above',
    updating: 'Updating labs...',
    showingOf: (shown, total) => `Showing ${shown} of ${total} labs`,
    emptyTitle: 'No labs match your selected filters.',
    verifiedBadge: '✓ Verified',
    unverifiedBadge: 'Not Verified',
    yrsExp: 'yrs exp',
    reviews: 'reviews',
    pickup: 'Pickup',
    startsAt: 'Starts',
    reports: 'Reports',
    viewLab: 'View Lab',
    bookTest: 'Book Test',
    prev: '‹ Prev',
    next: 'Next ›',
    pageOf: (page, totalPages) => `Page ${page} of ${totalPages}`,
  },
  hi: {
    title: 'लैब और डायग्नोस्टिक टेस्ट बुकिंग',
    subtitle:
      'डायग्नोस्टिक लैब और पैथोलॉजी टेस्ट खोजें, सत्यापन, टेस्ट श्रेणी, शहर और होम कलेक्शन के अनुसार फ़िल्टर करें।',
    searchPlaceholder: 'लैब का नाम, टेस्ट (CBC, Thyroid, HbA1c), या शहर खोजें...',
    clearSearch: 'खोज साफ़ करें',
    sortRecommended: 'क्रम: अनुशंसित',
    sortRating: 'क्रम: उच्चतम रेटिंग',
    sortPriceAsc: 'क्रम: कम से अधिक कीमत',
    sortPriceDesc: 'क्रम: अधिक से कम कीमत',
    sortExperience: 'क्रम: सर्वाधिक अनुभवी',
    showFilters: 'फ़िल्टर',
    hideFilters: 'फ़िल्टर छिपाएं',
    filters: 'फ़िल्टर',
    resetAll: 'सभी रीसेट करें',
    verificationStatus: 'सत्यापन स्थिति',
    allLabs: 'सभी लैब',
    verifiedOnly: 'केवल सत्यापित लैब',
    notVerified: 'असत्यापित',
    testCategory: 'टेस्ट श्रेणी',
    allCategories: 'सभी श्रेणियां',
    city: 'शहर',
    allCities: 'सभी शहर',
    searchCityPlaceholder: 'शहर खोजें...',
    noCityMatch: 'कोई शहर नहीं मिला',
    homeSampleCollection: 'होम सैंपल कलेक्शन',
    freeHomePickup: 'मुफ्त होम पिकअप',
    maxStartingPrice: 'अधिकतम शुरुआती कीमत',
    anyPrice: 'कोई भी कीमत',
    under300: '₹300 से कम',
    under500: '₹500 से कम',
    under1000: '₹1,000 से कम',
    minRating: 'न्यूनतम रेटिंग',
    anyRating: 'कोई भी रेटिंग',
    rating45: '4.5★ और अधिक',
    rating40: '4.0★ और अधिक',
    rating30: '3.0★ और अधिक',
    rating20: '2.0★ और अधिक',
    updating: 'लैब अपडेट हो रहे हैं...',
    showingOf: (shown, total) => `${total} में से ${shown} लैब दिखाए जा रहे हैं`,
    emptyTitle: 'आपके चुने हुए फ़िल्टर से कोई लैब नहीं मिली।',
    verifiedBadge: '✓ सत्यापित',
    unverifiedBadge: 'असत्यापित',
    yrsExp: 'वर्ष अनुभव',
    reviews: 'समीक्षाएं',
    pickup: 'पिकअप',
    startsAt: 'शुरुआत',
    reports: 'रिपोर्ट',
    viewLab: 'लैब देखें',
    bookTest: 'टेस्ट बुक करें',
    prev: '‹ पिछला',
    next: 'अगला ›',
    pageOf: (page, totalPages) => `पृष्ठ ${page} / ${totalPages}`,
  },
  gu: {
    title: 'લેબ અને ડાયગ્નોસ્ટિક ટેસ્ટ બુકિંગ',
    subtitle:
      'ડાયગ્નોસ્ટિક લેબ્સ અને પેથોલોજી ટેસ્ટ શોધો, ચકાસણી, ટેસ્ટ શ્રેણી, શહેર અને હોમ કલેક્શન મુજબ ફિલ્ટર કરો.',
    searchPlaceholder: 'લેબનું નામ, ટેસ્ટ (CBC, Thyroid, HbA1c), અથવા શહેર શોધો...',
    clearSearch: 'શોધ સાફ કરો',
    sortRecommended: 'ક્રમ: ભલામણ કરેલ',
    sortRating: 'ક્રમ: સૌથી વધુ રેટિંગ',
    sortPriceAsc: 'ક્રમ: ઓછી થી વધુ કિંમત',
    sortPriceDesc: 'ક્રમ: વધુ થી ઓછી કિંમત',
    sortExperience: 'ક્રમ: સૌથી વધુ અનુભવી',
    showFilters: 'ફિલ્ટર્સ',
    hideFilters: 'ફિલ્ટર્સ છુપાવો',
    filters: 'ફિલ્ટર્સ',
    resetAll: 'બધું રીસેટ કરો',
    verificationStatus: 'ચકાસણી સ્થિતિ',
    allLabs: 'બધી લેબ્સ',
    verifiedOnly: 'ફક્ત પ્રમાણિત લેબ્સ',
    notVerified: 'અપ્રમાણિત',
    testCategory: 'ટેસ્ટ શ્રેણી',
    allCategories: 'બધી શ્રેણીઓ',
    city: 'શહેર',
    allCities: 'બધા શહેરો',
    searchCityPlaceholder: 'શહેર શોધો...',
    noCityMatch: 'કોઈ શહેર મળ્યું નથી',
    homeSampleCollection: 'હોમ સેમ્પલ કલેક્શન',
    freeHomePickup: 'મફત હોમ પિકઅપ',
    maxStartingPrice: 'મહત્તમ શરૂઆતી કિંમત',
    anyPrice: 'કોઈપણ કિંમત',
    under300: '₹300 થી ઓછી',
    under500: '₹500 થી ઓછી',
    under1000: '₹1,000 થી ઓછી',
    minRating: 'ન્યૂનતમ રેટિંગ',
    anyRating: 'કોઈપણ રેટિંગ',
    rating45: '4.5★ અને વધુ',
    rating40: '4.0★ અને વધુ',
    rating30: '3.0★ અને વધુ',
    rating20: '2.0★ અને વધુ',
    updating: 'લેબ્સ અપડેટ થઈ રહ્યા છે...',
    showingOf: (shown, total) => `${total} માંથી ${shown} લેબ્સ બતાવે છે`,
    emptyTitle: 'તમારા પસંદ કરેલા ફિલ્ટર્સ સાથે કોઈ લેબ મળી નથી.',
    verifiedBadge: '✓ પ્રમાણિત',
    unverifiedBadge: 'અપ્રમાણિત',
    yrsExp: 'વર્ષ અનુભવ',
    reviews: 'સમીક્ષાઓ',
    pickup: 'પિકઅપ',
    startsAt: 'શરૂઆત',
    reports: 'રિપોર્ટ્સ',
    viewLab: 'લેબ જુઓ',
    bookTest: 'ટેસ્ટ બુક કરો',
    prev: '‹ પાછળ',
    next: 'આગળ ›',
    pageOf: (page, totalPages) => `પૃષ્ઠ ${page} / ${totalPages}`,
  },
};

export const LabsDirectoryView: React.FC<LabsDirectoryViewProps> = ({
  initialLabs,
  categories,
  cities,
}) => {
  const { language } = useLanguage();
  const t = COPY[language];

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('all');
  const [freeHomePickup, setFreeHomePickup] = useState(false);
  const [maxPrice, setMaxPrice] = useState('0');
  const [minRating, setMinRating] = useState('0');
  const [sort, setSort] = useState('recommended');
  const [page, setPage] = useState(1);

  const [labs, setLabs] = useState<Lab[]>(initialLabs.slice(0, 8));
  const [total, setTotal] = useState(initialLabs.length);
  const [totalPages, setTotalPages] = useState(Math.max(1, Math.ceil(initialLabs.length / 8)));
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);

  const dynamicTexts = useMemo(() => {
    const list: string[] = [...cities];
    for (const cat of categories) {
      if (cat.name) list.push(cat.name);
    }
    for (const lab of labs) {
      list.push(
        lab.name,
        lab.accreditation,
        lab.tagline,
        lab.city,
        lab.timing,
        lab.homePickupFee,
        lab.reportDelivery
      );
      for (const test of lab.popularTests.slice(0, 3)) {
        list.push(test.name);
      }
    }
    return list;
  }, [cities, categories, labs]);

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
      category,
      verified: verifiedFilter,
      city,
      freeHomePickup: String(freeHomePickup),
      maxPrice,
      minRating,
      sort,
      page: String(page),
      limit: '8',
    });
    return params.toString();
  }, [
    debouncedQuery,
    category,
    verifiedFilter,
    city,
    freeHomePickup,
    maxPrice,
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
    const loadLabs = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/public/labs?${queryParamsString}`);
        const json = (await res.json()) as {
          success: boolean;
          data: {
            labs: Lab[];
            total: number;
            totalPages: number;
          } | null;
        };
        if (active && json.success && json.data) {
          setLabs(json.data.labs);
          setTotal(json.data.total);
          setTotalPages(json.data.totalPages);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadLabs();
    return () => {
      active = false;
    };
  }, [queryParamsString]);

  const resetFilters = () => {
    setSearchQuery('');
    setDebouncedQuery('');
    setVerifiedFilter('all');
    setCategory('all');
    setCity('all');
    setFreeHomePickup(false);
    setMaxPrice('0');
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
              aria-label="Search laboratories"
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
            aria-label="Sort labs"
          >
            <option value="recommended">{t.sortRecommended}</option>
            <option value="rating">{t.sortRating}</option>
            <option value="price_asc">{t.sortPriceAsc}</option>
            <option value="price_desc">{t.sortPriceDesc}</option>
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

        {/* Left Filters + Right Labs Grid */}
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
                  name="labVerifiedFilter"
                  checked={verifiedFilter === 'all'}
                  onChange={() => {
                    setVerifiedFilter('all');
                    setPage(1);
                  }}
                />
                <span>{t.allLabs}</span>
              </label>
              <label className={styles.optionRow}>
                <input
                  type="radio"
                  name="labVerifiedFilter"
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
                  name="labVerifiedFilter"
                  checked={verifiedFilter === 'unverified'}
                  onChange={() => {
                    setVerifiedFilter('unverified');
                    setPage(1);
                  }}
                />
                <span>{t.notVerified}</span>
              </label>
            </div>

            {/* 2. Test Category */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.testCategory}</div>
              <div className={styles.categoryList}>
                <label className={styles.optionRow}>
                  <input
                    type="radio"
                    name="labCategoryFilter"
                    checked={category === 'all'}
                    onChange={() => {
                      setCategory('all');
                      setPage(1);
                    }}
                  />
                  <span>{t.allCategories}</span>
                </label>
                {categories.map((cat) => (
                  <label key={cat.id} className={styles.optionRow}>
                    <input
                      type="radio"
                      name="labCategoryFilter"
                      checked={category === cat.slug}
                      onChange={() => {
                        setCategory(cat.slug);
                        setPage(1);
                      }}
                    />
                    <span>
                      {language === 'hi' && cat.nameHi
                        ? cat.nameHi
                        : language === 'gu' && cat.nameGu
                        ? cat.nameGu
                        : tr(cat.name)}
                    </span>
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

            {/* 4. Home Sample Collection */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.homeSampleCollection}</div>
              <label className={styles.optionRow}>
                <input
                  type="checkbox"
                  checked={freeHomePickup}
                  onChange={(e) => {
                    setFreeHomePickup(e.target.checked);
                    setPage(1);
                  }}
                />
                <span>{t.freeHomePickup}</span>
              </label>
            </div>

            {/* 5. Starting Price */}
            <div className={styles.filterGroup}>
              <div className={styles.groupLabel}>{t.maxStartingPrice}</div>
              <select
                className={styles.filterSelect}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
              >
                <option value="0">{t.anyPrice}</option>
                <option value="300">{t.under300}</option>
                <option value="500">{t.under500}</option>
                <option value="1000">{t.under1000}</option>
              </select>
            </div>

            {/* 6. Minimum Rating */}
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

          {/* Right Side: Lab Cards */}
          <section className={styles.resultsCol}>
            <div className={styles.resultsBar}>
              <span className={styles.resultsCount} role="status">
                {loading ? t.updating : t.showingOf(labs.length, total)}
              </span>
            </div>

            {labs.length === 0 ? (
              <div className={styles.emptyCard}>
                <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{t.emptyTitle}</p>
                <button type="button" className={styles.btnPrimary} onClick={resetFilters}>
                  {t.resetAll}
                </button>
              </div>
            ) : (
              <div className={styles.doctorsGrid}>
                {labs.map((lab) => {
                  const localizedTagline =
                    language === 'hi' && lab.taglineHi
                      ? lab.taglineHi
                      : language === 'gu' && lab.taglineGu
                      ? lab.taglineGu
                      : tr(lab.tagline);

                  return (
                    <article key={lab.id} className={styles.doctorCard}>
                      <div>
                        <div className={styles.cardTop}>
                          <div className={styles.avatarBox}>
                            {lab.image ? (
                              <Image
                                src={lab.image}
                                alt={lab.name}
                                width={68}
                                height={68}
                                className={styles.avatarImg}
                              />
                            ) : (
                              <span>{lab.avatarIcon || '🔬'}</span>
                            )}
                          </div>
                          <div className={styles.docMeta}>
                            <div className={styles.nameRow}>
                              <h3 className={styles.docName}>{tr(lab.name)}</h3>
                              {lab.isVerified ? (
                                <span className={styles.verifiedBadge}>{t.verifiedBadge}</span>
                              ) : (
                                <span className={styles.unverifiedBadge}>{t.unverifiedBadge}</span>
                              )}
                            </div>
                            <p className={styles.specialtyText}>{tr(lab.accreditation)}</p>
                            <p className={styles.qualText}>
                              {lab.experienceYears} {t.yrsExp} • {localizedTagline}
                            </p>
                          </div>
                        </div>

                        <div className={styles.detailsBox}>
                          <div className={styles.detailLine}>
                            <span>📍 {tr(lab.city)}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{tr(lab.timing)}</span>
                          </div>
                          <div className={styles.detailLine}>
                            <span>
                              ⭐ {lab.rating.toFixed(1)} ({lab.reviewsCount} {t.reviews})
                            </span>
                            <span style={{ color: 'var(--text-muted)' }}>
                              🏠 {t.pickup}: {tr(lab.homePickupFee)}
                            </span>
                          </div>
                          {lab.popularTests.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.2rem' }}>
                              {lab.popularTests.slice(0, 3).map((test) => (
                                <span
                                  key={test.name}
                                  style={{
                                    fontSize: '0.73rem',
                                    padding: '0.16rem 0.5rem',
                                    borderRadius: '999px',
                                    background: '#f1f7f3',
                                    color: 'var(--primary-green-dark)',
                                    fontWeight: 600,
                                  }}
                                >
                                  {tr(test.name)} · ₹{test.price}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className={styles.cardFooter}>
                        <div className={styles.feeBlock}>
                          <span className={styles.feeAmount}>
                            {t.startsAt} ₹{lab.startingPrice}
                          </span>
                          <span className={styles.slotLabel}>
                            {t.reports}: {tr(lab.reportDelivery)}
                          </span>
                        </div>
                        <div className={styles.cardActions}>
                          <Link
                            href={`/labs/${lab.slug || lab.id}`}
                            className={styles.btnOutline}
                          >
                            {t.viewLab}
                          </Link>
                          <button
                            type="button"
                            className={styles.btnPrimary}
                            onClick={() => setSelectedLab(lab)}
                          >
                            {t.bookTest}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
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

      <LabBookingModal lab={selectedLab} onClose={() => setSelectedLab(null)} />
    </main>
  );
};
