'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Lab } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import styles from './CategoryLabs.module.css';

interface CategoryLabsProps {
  allLabs: Lab[];
  onBookLab?: (lab: Lab) => void;
}

export const CategoryLabs: React.FC<CategoryLabsProps> = ({ allLabs, onBookLab }) => {
  const { language } = useLanguage();

  // 1. Diagnostic test category dropdown selection
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categoryMenuOpen, setCategoryMenuOpen] = useState<boolean>(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target as Node)) {
        setCategoryMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCategoryMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // 2. Lab/Test text search query
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');

  // 3. Server-side pagination & loading state (default 4, expandable via Show More)
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(4);
  const [labs, setLabs] = useState<Lab[]>(allLabs.slice(0, 4));
  const [totalFiltered, setTotalFiltered] = useState<number>(allLabs.length);
  const [totalPages, setTotalPages] = useState<number>(
    Math.max(1, Math.ceil(allLabs.length / 4))
  );
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams({
      q: debouncedQuery,
      category: selectedCategory,
      page: String(page),
      limit: String(limit),
    });

    fetch(`/api/public/labs?${params.toString()}`)
      .then((res) => res.json())
      .then(
        (json: {
          success: boolean;
          data: { labs: Lab[]; total?: number; totalPages: number } | null;
        }) => {
          if (!active) return;
          if (json.success && json.data) {
            setLabs(json.data.labs);
            setTotalFiltered(json.data.total ?? json.data.labs.length);
            setTotalPages(json.data.totalPages);
          }
          setLoading(false);
        }
      )
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery, selectedCategory, page, limit]);

  // Diagnostic Categories for the Dropdown (loaded from Super Admin API)
  const [labCategories, setLabCategories] = useState<
    { id: string; slug: string; icon: string; name: string; nameHi: string; nameGu: string }[]
  >([
    { id: 'cat-blood', slug: 'blood', icon: '🩸', name: 'Routine Blood & Pathology (CBC, ESR)', nameHi: 'रूटीन ब्लड व पैथोलॉजी', nameGu: 'રૂટિન બ્લડ & પેથોલોજી' },
    { id: 'cat-fullbody', slug: 'fullbody', icon: '🧬', name: 'Preventive Full Body Health Packages', nameHi: 'सम्पूर्ण शरीर स्वास्थ्य पैकेज', nameGu: 'સંપૂર્ણ શરીર હેલ્થ પેકેજ' },
    { id: 'cat-diabetes', slug: 'diabetes', icon: '🍬', name: 'Diabetes & HbA1c Monitoring', nameHi: 'मधुमेह व HbA1c प्रोफाइल', nameGu: 'ડાયાબિટીસ & HbA1c પ્રોફાઇલ' },
    { id: 'cat-lipid', slug: 'lipid', icon: '❤️', name: 'Cardiac Risk & Lipid (Cholesterol)', nameHi: 'लिपिड प्रोफाइल व हृदय जांच', nameGu: 'લિપિડ પ્રોફાઇલ & હાર્ટ ટેસ્ટ' },
    { id: 'cat-thyroid', slug: 'thyroid', icon: '🩺', name: 'Thyroid (T3, T4, TSH) & Hormones', nameHi: 'थायरॉयड व हार्मोन पैनल', nameGu: 'થાઇરોઇડ & હોર્મોન પેનલ' },
    { id: 'cat-vitamins', slug: 'vitamins', icon: '🦴', name: 'Vitamin D & B12 Vitality Screen', nameHi: 'विटामिन D व B12 जांच', nameGu: 'વિટામિન D & B12 ટેસ્ટ' },
  ]);

  useEffect(() => {
    let active = true;
    fetch('/api/public/lab-categories')
      .then((res) => res.json())
      .then(
        (json: {
          success: boolean;
          data:
            | { id: string; slug: string; icon: string; name: string; nameHi: string; nameGu: string }[]
            | null;
        }) => {
          if (active && json.success && Array.isArray(json.data) && json.data.length > 0) {
            setLabCategories(json.data);
          }
        }
      )
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const displayedLabs = labs;

  const handleBookClick = (lab: Lab) => {
    if (onBookLab) {
      onBookLab(lab);
    } else {
      alert(`Booking initiated for ${lab.name}. Certified NABL phlebotomist will contact you for doorstep sample collection.`);
    }
  };

  return (
    <section className={styles.labsSection} id="lab-booking">
      <div className={styles.ambientHalo}></div>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 3h6" />
              <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
              <path d="M7.5 15h9" />
            </svg>
            <span>
              {language === 'en'
                ? '100% NABL ACCREDITED LABS'
                : language === 'hi'
                ? '100% NABL प्रमाणित लैब्स'
                : '100% NABL પ્રમાણિત લેબ્સ'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Verified Diagnostic
                <br />
                <span>Labs & Tests</span>
              </>
            ) : language === 'hi' ? (
              <>
                सत्यापित
                <br />
                <span>डायग्नोस्टिक लैब्स व टेस्ट</span>
              </>
            ) : (
              <>
                પ્રમાણિત
                <br />
                <span>ડાયગ્નોસ્ટિક લેબ્સ અને ટેસ્ટ્સ</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Certified NABL diagnostic pathology centers with 30-min doorstep sample pickup & digital reports on WhatsApp.'
              : language === 'hi'
              ? '30 मिनट में घर बैठे सैंपल कलेक्शन और व्हाट्सएप पर प्रमाणित डिजिटल रिपोर्ट प्राप्त करें।'
              : '30 મિનિટમાં ઘરબેઠા સેમ્પલ કલેક્શન અને WhatsApp પર સચોટ ડિજિટલ રિપોર્ટ મેળવો.'}
          </p>
        </div>

        {/* 1. Dedicated Lab Search Bar */}
        <div className={styles.labSearchWrapper}>
          {/* Left Lab Tag Badge */}
          <div className={styles.labBadgePill}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 3h6" />
              <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
            </svg>
            <span>{language === 'en' ? 'Labs' : language === 'hi' ? 'लैब्स' : 'લેબ્સ'}</span>
            <span className={styles.labCountBadge}>{allLabs.length} NABL</span>
          </div>

          {/* Search Box with Diagnostic Category Dropdown */}
          <div className={styles.searchBoxInner}>
            <div className={styles.labCategoryDropdownWrap} ref={categoryDropdownRef}>
              <button
                type="button"
                className={`${styles.labDropdownTrigger} ${
                  categoryMenuOpen ? styles.labDropdownTriggerOpen : ''
                }`}
                onClick={() => setCategoryMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={categoryMenuOpen}
                aria-label="Select Diagnostic Category"
              >
                <span className={styles.labDropdownTriggerLabel}>
                  {selectedCategory === 'all'
                    ? language === 'en'
                      ? 'All Diagnostic Categories'
                      : language === 'hi'
                      ? 'सभी लैब श्रेणियां'
                      : 'બધી લેબ કેટેગરીઝ'
                    : (() => {
                        const found = labCategories.find((c) => c.slug === selectedCategory);
                        if (!found) return 'All Diagnostic Categories';
                        return language === 'en'
                          ? found.name
                          : language === 'hi'
                          ? found.nameHi || found.name
                          : found.nameGu || found.name;
                      })()}
                </span>
                <span
                  className={`${styles.dropdownArrow} ${
                    categoryMenuOpen ? styles.dropdownArrowOpen : ''
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              {categoryMenuOpen && (
                <div className={styles.labDropdownMenu} role="listbox">
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === 'all'}
                    className={`${styles.labDropdownOption} ${
                      selectedCategory === 'all' ? styles.labDropdownOptionActive : ''
                    }`}
                    onClick={() => {
                      setSelectedCategory('all');
                      setPage(1);
                      setCategoryMenuOpen(false);
                    }}
                  >
                    <span>
                      {language === 'en'
                        ? 'All Diagnostic Categories'
                        : language === 'hi'
                        ? 'सभी लैब श्रेणियां'
                        : 'બધી લેબ કેટેગરીઝ'}
                    </span>
                    {selectedCategory === 'all' && (
                      <span className={styles.labDropdownCheck}>✓</span>
                    )}
                  </button>
                  {labCategories.map((cat) => {
                    const label =
                      language === 'en'
                        ? cat.name
                        : language === 'hi'
                        ? cat.nameHi || cat.name
                        : cat.nameGu || cat.name;
                    const isActive = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`${styles.labDropdownOption} ${
                          isActive ? styles.labDropdownOptionActive : ''
                        }`}
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setPage(1);
                          setCategoryMenuOpen(false);
                        }}
                      >
                        <span>{label}</span>
                        {isActive && <span className={styles.labDropdownCheck}>✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Search text input */}
            <div className={styles.searchInputWrap}>
              <span className={styles.searchIconLens}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </span>
              <input
                type="text"
                className={styles.searchInput}
                placeholder={
                  language === 'en'
                    ? 'Search pathology labs or blood tests (CBC, Lipid, Thyroid)...'
                    : language === 'hi'
                    ? 'पैथोलॉजी लैब, ब्लड टेस्ट खोजें (जैसे CBC, थायरॉयड, फुल बॉडी)...'
                    : 'પેથોલોજી લેબ, બ્લડ ટેસ્ટ શોધો (દા.ત. CBC, થાઇરોઇડ, ફુલ બોડી)...'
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

            <button
              type="button"
              className={styles.searchActionBtn}
              onClick={() => {
                setDebouncedQuery(searchQuery);
                setPage(1);
              }}
            >
              <span>{language === 'en' ? 'Search Labs' : language === 'hi' ? 'खोजें' : 'શોધો'}</span>
            </button>
          </div>
        </div>

        {/* 2. Verified Lab Cards Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Loading verified labs...
          </div>
        ) : displayedLabs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            <p style={{ marginBottom: '0.85rem' }}>
              No approved diagnostic labs matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setDebouncedQuery('');
                setPage(1);
              }}
              style={{
                padding: '0.55rem 1.2rem',
                borderRadius: '9999px',
                border: '1.5px solid var(--primary-green)',
                background: '#ffffff',
                color: 'var(--primary-green-dark)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
        <>
          <div className={styles.labsDeckGrid}>
          {displayedLabs.map((lab) => (
            <div key={lab.id} className={styles.labPassCard}>
              {/* Top Ribbon */}
              <div className={styles.labTopRibbon}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.22rem 0.58rem',
                    borderRadius: '9999px',
                    background: lab.isVerified === false ? '#fef3c7' : 'var(--primary-green-light)',
                    color: lab.isVerified === false ? '#b45309' : 'var(--primary-green-dark)',
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  {lab.isVerified === false ? 'UNVERIFIED LAB' : lab.badge}
                </span>
                {lab.discountBadge && (
                  <span className={styles.discountBadgePill}>{lab.discountBadge}</span>
                )}
              </div>

              {/* Profile Header */}
              <div className={styles.labProfileHeader}>
                <div className={styles.labIconCircle}>
                  {lab.image ? (
                    <img
                      src={lab.image}
                      alt={lab.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 3h6" />
                      <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
                      <path d="M7.5 15h9" />
                    </svg>
                  )}
                </div>

                <div className={styles.labInfoMain}>
                  <h4 className={styles.labName}>
                    <Link href={`/labs/${lab.slug || lab.id}`}>{lab.name}</Link>
                  </h4>
                  <div className={styles.labAccreditationRow}>
                    <span>{lab.accreditation}</span>
                  </div>
                </div>
              </div>

              {/* Lab Card Body */}
              <div className={styles.labCardBody}>
                {/* Rating & City */}
                <div className={styles.ratingRow}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.22rem',
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      color: '#b45309',
                      padding: '0.12rem 0.45rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                    }}
                  >
                    <span className={styles.starIcon}>★</span>
                    <span>{lab.rating}</span>
                  </span>
                  <span className={styles.reviewsCount}>({lab.reviewsCount}+ reviews)</span>
                </div>

                {/* Soft Highlight Strip */}
                <div className={styles.perksList}>
                  <div className={styles.perkItem}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green-dark)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{lab.homePickupTime} • {lab.homePickupFee}</span>
                  </div>
                </div>

                {/* Popular Tests */}
                <div className={styles.popularTestsGroup}>
                  <span className={styles.popularTestsLabel}>
                    {language === 'en'
                      ? 'Popular Tests'
                      : language === 'hi'
                      ? 'प्रमुख टेस्ट'
                      : 'મુખ્ય ટેસ્ટ'}
                  </span>
                  {lab.popularTests.slice(0, 2).map((test, tIdx) => (
                    <div key={tIdx} className={styles.testItemPill}>
                      <span className={styles.testName} title={test.name}>
                        {test.name}
                      </span>
                      <span className={styles.testPrice}>₹{test.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Card Footer */}
              <div className={styles.labCardFooter}>
                <div className={styles.labPriceBlock}>
                  <span className={styles.labPriceLabel}>
                    {language === 'en'
                      ? 'Starting from'
                      : language === 'hi'
                      ? 'शुरुआती फीस'
                      : 'પ્રારંભિક ફી'}
                  </span>
                  <span className={styles.labPriceAmount}>₹{lab.startingPrice}</span>
                </div>

                <button
                  type="button"
                  className={styles.bookLabBtn}
                  onClick={() => handleBookClick(lab)}
                >
                  <span>
                    {language === 'en'
                      ? 'Book Test'
                      : language === 'hi'
                      ? 'टेस्ट बुक करें'
                      : 'ટેસ્ટ બુક કરો'}
                  </span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
          </div>

          {totalFiltered > 4 && (
            <div className={styles.exploreMoreWrap}>
              {limit <= 4 ? (
                <button
                  type="button"
                  className={styles.exploreMoreBtn}
                  onClick={() => {
                    setLimit(24);
                    setPage(1);
                  }}
                >
                  <span>
                    {language === 'en'
                      ? `Show More Labs (${totalFiltered - labs.length} more)`
                      : language === 'hi'
                      ? `और लैब्स देखें (${totalFiltered - labs.length})`
                      : `વધુ લેબ્સ જુઓ (${totalFiltered - labs.length})`}
                  </span>
                  <span>↓</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.exploreMoreBtn}
                  onClick={() => {
                    setLimit(4);
                    setPage(1);
                  }}
                >
                  <span>
                    {language === 'en'
                      ? 'Show Less'
                      : language === 'hi'
                      ? 'कम दिखाएं'
                      : 'ઓછા જુઓ'}
                  </span>
                  <span>↑</span>
                </button>
              )}
            </div>
          )}
        </>
        )}
      </div>
    </section>
  );
};

