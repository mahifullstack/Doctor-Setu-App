'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Speciality, Doctor } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
import styles from './CategoryDoctors.module.css';

interface CategoryDoctorsProps {
  specialities: Speciality[];
  allDoctors: Doctor[];
  totalApprovedDoctors?: number;
  onBookDoctor: (doctor: Doctor) => void;
}

export const CategoryDoctors: React.FC<CategoryDoctorsProps> = ({
  specialities,
  allDoctors,
  totalApprovedDoctors,
  onBookDoctor,
}) => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState<boolean>(false);
  const [displayCount, setDisplayCount] = useState<number>(totalApprovedDoctors ?? allDoctors.length);
  const hasCountedRef = useRef<boolean>(false);

  // 1. Department / Specialty dropdown selection
  const [selectedDeptSlug, setSelectedDeptSlug] = useState<string>('all');
  const [deptMenuOpen, setDeptMenuOpen] = useState<boolean>(false);
  const deptDropdownRef = useRef<HTMLDivElement>(null);
  const deptCloseTimerRef = useRef<number | null>(null);

  const clearDeptCloseTimer = () => {
    if (deptCloseTimerRef.current !== null) {
      window.clearTimeout(deptCloseTimerRef.current);
      deptCloseTimerRef.current = null;
    }
  };

  const handleDeptMouseEnter = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    clearDeptCloseTimer();
    setDeptMenuOpen(true);
  };

  const handleDeptMouseLeave = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    clearDeptCloseTimer();
    deptCloseTimerRef.current = window.setTimeout(() => {
      setDeptMenuOpen(false);
    }, 160);
  };

  // Scroll-reveal observer + continuous scroll-linked parallax CSS var (zero React re-renders)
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
      // 0 when section top enters bottom of viewport, 1 when section bottom leaves top (for parallax)
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = Math.max(0, Math.min(1, raw));
      // 0 when rail enters bottom of viewport, 1 when rail reaches the navbar area so it completes while visible
      const railStart = vh * 0.95;
      const railEnd = vh * 0.1;
      const railProgress = Math.max(0, Math.min(1, (railStart - rect.top) / (railStart - railEnd)));
      section.style.setProperty('--doc-scroll', progress.toFixed(4));
      section.style.setProperty('--doc-rail', railProgress.toFixed(4));
      section.style.setProperty('--doc-parallax', ((progress - 0.5) * 2).toFixed(4));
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

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (deptDropdownRef.current && !deptDropdownRef.current.contains(e.target as Node)) {
        setDeptMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDeptMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      clearDeptCloseTimer();
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // 2. Doctor text search query
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');

  // 3. Server-side pagination & loading state (default 6 = 2 rows of 3, expandable via Show More)
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(6);
  const [doctors, setDoctors] = useState<Doctor[]>(allDoctors.slice(0, 6));
  const [totalFiltered, setTotalFiltered] = useState<number>(
    totalApprovedDoctors ?? allDoctors.length
  );
  const [loading, setLoading] = useState<boolean>(false);

  // Debounce search input (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch server-side filtered/paginated doctors
  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams({
      q: debouncedQuery,
      department: selectedDeptSlug,
      page: String(page),
      limit: String(limit),
    });

    fetch(`/api/public/doctors?${params.toString()}`)
      .then((res) => res.json())
      .then(
        (json: {
          success: boolean;
          data: {
            doctors: Doctor[];
            total: number;
            totalPages: number;
          } | null;
        }) => {
          if (!active) return;
          if (json.success && json.data) {
            setDoctors(json.data.doctors);
            setTotalFiltered(json.data.total);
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
  }, [debouncedQuery, selectedDeptSlug, page, limit]);

  const displayedDoctors = doctors;
  const totalCount = totalApprovedDoctors ?? allDoctors.length;
  const cardsBatchKey = `${selectedDeptSlug}-${debouncedQuery}-${limit}-${page}`;

  // Animated count-up for the verified doctors badge pill when section enters view
  useEffect(() => {
    if (!inView || totalCount <= 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || hasCountedRef.current) {
      const id = requestAnimationFrame(() => setDisplayCount(totalCount));
      return () => cancelAnimationFrame(id);
    }

    hasCountedRef.current = true;
    const duration = 950;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayCount(Math.max(1, Math.round(eased * totalCount)));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, totalCount]);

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
    card.style.setProperty('--rx', `${(-py * 5.5).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(px * 6.5).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.departmentSection} ${inView ? styles.sectionInView : ''}`}
      id="doctor-booking"
    >
      {/* Scroll-linked ambient background glows & subtle medical accents */}
      <div className={styles.ambientHalo} aria-hidden="true"></div>
      <div className={styles.ambientHaloLeft} aria-hidden="true"></div>
      <span className={`${styles.decorCross} ${styles.decorCrossOne}`} aria-hidden="true">+</span>
      <span className={`${styles.decorCross} ${styles.decorCrossTwo}`} aria-hidden="true">+</span>
      <span className={styles.decorOrb} aria-hidden="true"></span>
      <div className={styles.scrollRail} aria-hidden="true">
        <span className={styles.scrollRailFill}></span>
      </div>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span className={styles.badgePulseDot} aria-hidden="true"></span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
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

          <div className={styles.titleAccentLine} aria-hidden="true"></div>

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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{language === 'en' ? 'Doctors' : language === 'hi' ? 'डॉक्टर्स' : 'ડૉક્ટર્સ'}</span>
            <span className={styles.doctorCountBadge}>{displayCount}+</span>
          </div>

          {/* Search Box with Department Dropdown */}
          <div className={styles.searchBoxInner}>
            <div
              className={styles.deptDropdownWrap}
              ref={deptDropdownRef}
              onMouseEnter={handleDeptMouseEnter}
              onMouseLeave={handleDeptMouseLeave}
            >
              <button
                type="button"
                className={`${styles.deptDropdownTrigger} ${
                  deptMenuOpen ? styles.deptDropdownTriggerOpen : ''
                }`}
                onClick={() => {
                  clearDeptCloseTimer();
                  setDeptMenuOpen((prev) => !prev);
                }}
                aria-haspopup="listbox"
                aria-expanded={deptMenuOpen}
                aria-label="Select Clinical Department"
              >
                <span className={styles.deptDropdownTriggerLabel}>
                  {selectedDeptSlug === 'all'
                    ? language === 'en'
                      ? 'All Departments'
                      : language === 'hi'
                      ? 'सभी विभाग'
                      : 'બધા વિભાગો'
                    : (() => {
                        const found = specialities.find((d) => d.slug === selectedDeptSlug);
                        if (!found) return 'All Departments';
                        return `${language === 'en' ? found.title : found.titleHi} (${found.onlineCount} ${
                          language === 'en' ? 'Online' : 'ઓનલાઇન'
                        })`;
                      })()}
                </span>
                <span
                  className={`${styles.dropdownArrow} ${
                    deptMenuOpen ? styles.dropdownArrowOpen : ''
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              <div
                className={`${styles.deptDropdownPanel} ${
                  deptMenuOpen ? styles.deptDropdownPanelOpen : ''
                }`}
                aria-hidden={!deptMenuOpen}
              >
                <div className={styles.deptDropdownMenu} role="listbox">
                  <button
                    type="button"
                    role="option"
                    aria-selected={selectedDeptSlug === 'all'}
                    tabIndex={deptMenuOpen ? 0 : -1}
                    style={{ '--opt-i': 0 } as React.CSSProperties}
                    className={`${styles.deptDropdownOption} ${
                      selectedDeptSlug === 'all' ? styles.deptDropdownOptionActive : ''
                    }`}
                    onClick={() => {
                      clearDeptCloseTimer();
                      setSelectedDeptSlug('all');
                      setPage(1);
                      setDeptMenuOpen(false);
                    }}
                  >
                    <span className={styles.deptOptionLabel}>
                      <span className={styles.deptOptionDot} aria-hidden="true" />
                      <span>
                        {language === 'en'
                          ? 'All Departments'
                          : language === 'hi'
                          ? 'सभी विभाग'
                          : 'બધા વિભાગો'}
                      </span>
                    </span>
                    {selectedDeptSlug === 'all' && (
                      <span className={styles.deptDropdownCheck}>✓</span>
                    )}
                  </button>
                  {specialities.map((dept, deptIdx) => {
                    const label = `${language === 'en' ? dept.title : dept.titleHi} (${dept.onlineCount} ${
                      language === 'en' ? 'Online' : 'ઓનલાઇન'
                    })`;
                    const isActive = selectedDeptSlug === dept.slug;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        tabIndex={deptMenuOpen ? 0 : -1}
                        style={{ '--opt-i': deptIdx + 1 } as React.CSSProperties}
                        className={`${styles.deptDropdownOption} ${
                          isActive ? styles.deptDropdownOptionActive : ''
                        }`}
                        onClick={() => {
                          clearDeptCloseTimer();
                          setSelectedDeptSlug(dept.slug);
                          setPage(1);
                          setDeptMenuOpen(false);
                        }}
                      >
                        <span className={styles.deptOptionLabel}>
                          <span className={styles.deptOptionDot} aria-hidden="true" />
                          <span>{label}</span>
                        </span>
                        {isActive && <span className={styles.deptDropdownCheck}>✓</span>}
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
                    ? 'Search by doctor, clinic, hospital, or symptom...'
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

            <button
              type="button"
              className={styles.searchActionBtn}
              onClick={() => {
                setDebouncedQuery(searchQuery);
                setPage(1);
              }}
            >
              <span>{language === 'en' ? 'Search Doctors' : language === 'hi' ? 'खोजें' : 'શોધો'}</span>
            </button>
          </div>
        </div>

        {/* 2. Verified Doctor Cards (NO VIDEO CALL) */}
        {loading ? (
          <div className={styles.doctorsDeckGrid} aria-busy="true" aria-label="Loading verified doctors">
            {Array.from({ length: Math.min(limit, 6) }).map((_, skIdx) => (
              <div
                key={`sk-${skIdx}`}
                className={styles.skeletonCard}
                style={{ '--sk-i': skIdx } as React.CSSProperties}
              >
                <div className={styles.skeletonRibbon} />
                <div className={styles.skeletonAvatar} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineLg}`} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineSm}`} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineMd}`} />
                <div className={styles.skeletonSlot} />
                <div className={styles.skeletonFooter}>
                  <div className={`${styles.skeletonLine} ${styles.skeletonLineFee}`} />
                  <div className={styles.skeletonBtn} />
                </div>
              </div>
            ))}
          </div>
        ) : displayedDoctors.length === 0 ? (
          <div className={styles.emptyStateBox}>
            <p style={{ marginBottom: '0.85rem' }}>
              No approved doctors matched your search. Try another department or keyword.
            </p>
            <button
              type="button"
              className={styles.resetFilterBtn}
              onClick={() => {
                setSelectedDeptSlug('all');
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
          <div key={cardsBatchKey} className={styles.doctorsDeckGrid}>
          {displayedDoctors.map((doctor, cardIndex) => {
            const clinicFee = doctor.clinicVisit?.fee || doctor.consultationFee;
            const nextSlot = doctor.clinicVisit?.nextSlot || doctor.nextSlotTime;
            const clinicName = doctor.clinicVisit?.clinicName || doctor.hospital;
            const clinicAddress = doctor.clinicVisit?.address || doctor.city;

            return (
              <ScrollReveal
                key={doctor.id}
                variant="up"
                delayMs={(cardIndex % 3) * 260}
                className={styles.cardSlot}
              >
              <div
                className={styles.doctorPassCard}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <span className={styles.cardSpotlight} aria-hidden="true"></span>
                {/* Top Verification Ribbon */}
                <div className={styles.cardTopRibbon}>
                  <span className={styles.ribbonSheen} aria-hidden="true"></span>
                  <div
                    className={styles.verifiedShield}
                    style={
                      doctor.isVerified === false
                        ? { background: '#fef3c7', color: '#b45309', borderColor: '#fde68a' }
                        : undefined
                    }
                  >
                    {doctor.isVerified === false ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    )}
                    <span>
                      {doctor.isVerified === false
                        ? language === 'en'
                          ? 'UNVERIFIED'
                          : language === 'hi'
                          ? 'असत्यापित'
                          : 'અપ્રમાણિત'
                        : language === 'en'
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
                          background: 'linear-gradient(135deg, var(--primary-green-light), var(--primary-green-tint))',
                          color: 'var(--primary-green-dark)',
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          letterSpacing: '0.03em',
                        }}
                      >
                        {doctor.name
                          .replace(/^Dr\.\s*/i, '')
                          .split(' ')
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase() || '')
                          .join('')}
                      </div>
                    )}
                    {doctor.availableToday && <span className={styles.cardLiveIndicator}></span>}
                  </div>

                  <div className={styles.doctorInfoMain}>
                    <h4 className={styles.doctorName}>
                      <Link href={`/doctors/${doctor.slug || doctor.id}`}>
                        {doctor.name}
                      </Link>
                    </h4>
                    <p className={styles.doctorSpecialtyTitle}>{doctor.specialty}</p>

                    <div className={styles.ratingRow}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.22rem',
                          background: '#fffbeb',
                          border: '1px solid #fde68a',
                          color: '#b45309',
                          padding: '0.12rem 0.48rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                        }}
                      >
                        <span className={styles.starIcon}>★</span>
                        <span>{doctor.rating}</span>
                      </span>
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
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green-dark)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                        <path d="M3 21h18" />
                        <path d="M5 21V7l8-4v18" />
                        <path d="M19 21V11l-6-4" />
                        <path d="M9 9v.01" />
                        <path d="M9 12v.01" />
                        <path d="M9 15v.01" />
                      </svg>
                      <span>{clinicName}</span>
                    </div>
                    <div className={styles.clinicAddressLine} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.35rem' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{clinicAddress}</span>
                    </div>
                  </div>

                  {/* Next Available Slot */}
                  <div className={styles.liveSlotAlert}>
                    <span className={styles.slotLabel} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green-dark)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {language === 'en'
                        ? 'Next Available Slot:'
                        : language === 'hi'
                        ? 'उपलब्ध स्लॉट:'
                        : 'ઉપલબ્ધ સ્લોટ:'}
                    </span>
                    <span className={styles.slotTime}>{nextSlot}</span>
                  </div>

                  {/* Symptoms Treated Tags (clickable 1-click filter) */}
                  <div className={styles.symptomsTagRow}>
                    {doctor.symptoms.slice(0, 2).map((sym, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        className={styles.symptomTag}
                        style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                        title={`Filter doctors for ${sym}`}
                        onClick={() => {
                          setSelectedDeptSlug('all');
                          setSearchQuery(sym);
                          setDebouncedQuery(sym);
                          setPage(1);
                        }}
                      >
                        {sym}
                      </button>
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
                    <span className={styles.bookBtnLabel}>
                      {language === 'en'
                        ? 'Book Slot'
                        : language === 'hi'
                        ? 'स्लॉट बुक करें'
                        : 'સ્લોટ બુક કરો'}
                    </span>
                    <span className={styles.bookBtnArrow} aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
              </ScrollReveal>
            );
          })}
          </div>

          {totalFiltered > 6 && (
            <div className={styles.exploreMoreWrap}>
              {limit <= 6 ? (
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
                      ? `Show More Doctors (${totalFiltered - doctors.length} more)`
                      : language === 'hi'
                      ? `और डॉक्टर देखें (${totalFiltered - doctors.length})`
                      : `વધુ ડૉક્ટર્સ જુઓ (${totalFiltered - doctors.length})`}
                  </span>
                  <span>↓</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.exploreMoreBtn}
                  onClick={() => {
                    setLimit(6);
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
