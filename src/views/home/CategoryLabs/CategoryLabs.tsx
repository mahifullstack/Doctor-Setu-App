'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Lab } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
import styles from './CategoryLabs.module.css';

interface CategoryLabsProps {
  allLabs: Lab[];
  onBookLab?: (lab: Lab) => void;
}

export const CategoryLabs: React.FC<CategoryLabsProps> = ({ allLabs, onBookLab }) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState<boolean>(false);
  const [displayLabCount, setDisplayLabCount] = useState<number>(allLabs.length);
  const hasCountedRef = useRef<boolean>(false);

  // 1. Diagnostic test category dropdown selection
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categoryMenuOpen, setCategoryMenuOpen] = useState<boolean>(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const categoryCloseTimerRef = useRef<number | null>(null);

  // Scroll-reveal observer + continuous scroll-linked parallax & top rail progress (zero React re-renders)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const rafId = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(rafId);
    }

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setInView(true);
            io?.disconnect();
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      io.observe(section);
    } else {
      const rafId = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(rafId);
    }

    let rafPending = false;
    const updateScrollVars = () => {
      rafPending = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = Math.max(0, Math.min(1, raw));
      section.style.setProperty('--lab-scroll', progress.toFixed(4));
      section.style.setProperty('--lab-parallax', ((progress - 0.5) * 2).toFixed(4));
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const clearCategoryCloseTimer = () => {
    if (categoryCloseTimerRef.current !== null) {
      window.clearTimeout(categoryCloseTimerRef.current);
      categoryCloseTimerRef.current = null;
    }
  };

  const handleCategoryMouseEnter = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    clearCategoryCloseTimer();
    setCategoryMenuOpen(true);
  };

  const handleCategoryMouseLeave = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    clearCategoryCloseTimer();
    categoryCloseTimerRef.current = window.setTimeout(() => {
      setCategoryMenuOpen(false);
    }, 160);
  };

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
      clearCategoryCloseTimer();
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
  const labsBatchKey = `${selectedCategory}-${debouncedQuery}-${limit}-${page}`;

  // Animated count-up for the NABL labs badge pill when section enters view
  useEffect(() => {
    const target = allLabs.length;
    if (!inView || target <= 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || hasCountedRef.current) {
      const id = requestAnimationFrame(() => setDisplayLabCount(target));
      return () => cancelAnimationFrame(id);
    }

    hasCountedRef.current = true;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayLabCount(Math.max(1, Math.round(eased * target)));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, allLabs.length]);

  // Pointer-tracked 3D card tilt + radial spotlight glow (DOM CSS vars, no React re-render)
  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    card.style.setProperty('--mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--my', `${y.toFixed(1)}px`);
    card.style.setProperty('--rx', `${(-py * 5.2).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(px * 6.2).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  const handleBookClick = (lab: Lab) => {
    if (onBookLab) {
      onBookLab(lab);
    } else {
      alert(`Booking initiated for ${lab.name}. Certified NABL phlebotomist will contact you for doorstep sample collection.`);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.labsSection} ${inView ? styles.sectionInView : ''}`}
      id="lab-booking"
    >
      {/* Scroll-linked ambient background glows & subtle diagnostic ring accents */}
      <div className={styles.ambientHalo} aria-hidden="true"></div>
      <div className={styles.ambientHaloRight} aria-hidden="true"></div>
      <span className={`${styles.decorRing} ${styles.decorRingOne}`} aria-hidden="true"></span>
      <span className={`${styles.decorRing} ${styles.decorRingTwo}`} aria-hidden="true"></span>
      <span className={styles.decorOrb} aria-hidden="true"></span>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span className={styles.badgePulseDot} aria-hidden="true"></span>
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

          <div className={styles.titleAccentLine} aria-hidden="true"></div>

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
            <span className={styles.labCountBadge}>{displayLabCount} NABL</span>
          </div>

          {/* Search Box with Diagnostic Category Dropdown */}
          <div className={styles.searchBoxInner}>
            <div
              className={styles.labCategoryDropdownWrap}
              ref={categoryDropdownRef}
              onMouseEnter={handleCategoryMouseEnter}
              onMouseLeave={handleCategoryMouseLeave}
            >
              <button
                type="button"
                className={`${styles.labDropdownTrigger} ${
                  categoryMenuOpen ? styles.labDropdownTriggerOpen : ''
                }`}
                onClick={() => {
                  clearCategoryCloseTimer();
                  setCategoryMenuOpen((prev) => !prev);
                }}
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

              <div
                className={`${styles.labDropdownPanel} ${
                  categoryMenuOpen ? styles.labDropdownPanelOpen : ''
                }`}
                aria-hidden={!categoryMenuOpen}
              >
                <div className={styles.labDropdownMenu} role="listbox">
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedCategory === 'all'}
                    tabIndex={categoryMenuOpen ? 0 : -1}
                    style={{ '--opt-i': 0 } as React.CSSProperties}
                    className={`${styles.labDropdownOption} ${
                      selectedCategory === 'all' ? styles.labDropdownOptionActive : ''
                    }`}
                    onClick={() => {
                      clearCategoryCloseTimer();
                      setSelectedCategory('all');
                      setPage(1);
                      setCategoryMenuOpen(false);
                    }}
                  >
                    <span className={styles.labOptionLabel}>
                      <span className={styles.labOptionDot} aria-hidden="true" />
                      <span>
                        {language === 'en'
                          ? 'All Diagnostic Categories'
                          : language === 'hi'
                          ? 'सभी लैब श्रेणियां'
                          : 'બધી લેબ કેટેગરીઝ'}
                      </span>
                    </span>
                    {selectedCategory === 'all' && (
                      <span className={styles.labDropdownCheck}>✓</span>
                    )}
                  </button>
                  {labCategories.map((cat, catIdx) => {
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
                        tabIndex={categoryMenuOpen ? 0 : -1}
                        style={{ '--opt-i': catIdx + 1 } as React.CSSProperties}
                        className={`${styles.labDropdownOption} ${
                          isActive ? styles.labDropdownOptionActive : ''
                        }`}
                        onClick={() => {
                          clearCategoryCloseTimer();
                          setSelectedCategory(cat.slug);
                          setPage(1);
                          setCategoryMenuOpen(false);
                        }}
                      >
                        <span className={styles.labOptionLabel}>
                          <span className={styles.labOptionDot} aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        {isActive && <span className={styles.labDropdownCheck}>✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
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
          <div className={styles.labsDeckGrid} aria-busy="true" aria-label="Loading verified labs">
            {Array.from({ length: Math.min(limit, 4) }).map((_, skIdx) => (
              <div
                key={`lab-sk-${skIdx}`}
                className={styles.skeletonCard}
                style={{ '--sk-i': skIdx } as React.CSSProperties}
              >
                <div className={styles.skeletonTopRow}>
                  <div className={styles.skeletonPill} />
                  <div className={styles.skeletonPillSm} />
                </div>
                <div className={styles.skeletonHeader}>
                  <div className={styles.skeletonIcon} />
                  <div className={styles.skeletonMeta}>
                    <div className={`${styles.skeletonLine} ${styles.skeletonLineLg}`} />
                    <div className={`${styles.skeletonLine} ${styles.skeletonLineSm}`} />
                  </div>
                </div>
                <div className={styles.skeletonPerk} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineFull}`} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineFull}`} />
                <div className={styles.skeletonFooter}>
                  <div className={styles.skeletonPrice} />
                  <div className={styles.skeletonBtn} />
                </div>
              </div>
            ))}
          </div>
        ) : displayedLabs.length === 0 ? (
          <div className={styles.emptyStateBox}>
            <p style={{ marginBottom: '0.85rem' }}>
              No approved diagnostic labs matched your filter.
            </p>
            <button
              type="button"
              className={styles.resetFilterBtn}
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setDebouncedQuery('');
                setPage(1);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
        <>
          <div key={labsBatchKey} className={styles.labsDeckGrid}>
          {displayedLabs.map((lab, labIdx) => (
            <ScrollReveal
              key={lab.id}
              variant="up"
              delayMs={(labIdx % 4) * 260}
              className={styles.labCardSlot}
            >
            <div
              className={styles.labPassCard}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <span className={styles.cardSpotlight} aria-hidden="true"></span>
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
                  <span className={styles.bookBtnLabel}>
                    {language === 'en'
                      ? 'Book Test'
                      : language === 'hi'
                      ? 'टेस्ट बुक करें'
                      : 'ટેસ્ટ બુક કરો'}
                  </span>
                  <span className={styles.bookBtnArrow} aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            </ScrollReveal>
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

