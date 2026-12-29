'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import type { SiteSettingsMap } from '@/lib/home-data';
import { UniversalSearch } from '@/views/components/UniversalSearch/UniversalSearch';
import { DnaHelixBg } from './DnaHelixBg/DnaHelixBg';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onOpenBookingModal: () => void;
  settings?: SiteSettingsMap;
}

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

function TypewriterTitle({
  line1,
  line2,
}: {
  line1: string;
  line2: string;
}) {
  const [state, setState] = useState({
    key: `${line1}|${line2}`,
    count: 0,
    done: false,
  });

  const currentKey = `${line1}|${line2}`;
  const isCurrentKey = state.key === currentKey;
  const line1Parts = splitGraphemes(line1);
  const line2Parts = splitGraphemes(line2);
  const totalCount = line1Parts.length + line2Parts.length;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = window.setTimeout(() => {
        setState({ key: currentKey, count: totalCount, done: true });
      }, 0);
      return () => window.clearTimeout(id);
    }

    let cancelled = false;
    let index = 0;
    let deleting = false;
    let timerId = 0;

    const resetId = window.setTimeout(() => {
      if (cancelled) return;
      setState({ key: currentKey, count: 0, done: false });

      const tick = () => {
        if (cancelled) return;

        if (!deleting) {
          index += 1;
          setState({ key: currentKey, count: index, done: false });

          if (index < totalCount) {
            const isLineBreak = index === line1Parts.length;
            timerId = window.setTimeout(tick, isLineBreak ? 220 : 65);
          } else {
            // Hold full headline so users can read it before erasing
            deleting = true;
            timerId = window.setTimeout(tick, 1900);
          }
        } else {
          index -= 1;
          setState({ key: currentKey, count: index, done: false });

          if (index > 0) {
            const isLineBreak = index === line1Parts.length;
            timerId = window.setTimeout(tick, isLineBreak ? 160 : 36);
          } else {
            // Short pause before typing again (infinite loop)
            deleting = false;
            timerId = window.setTimeout(tick, 420);
          }
        }
      };

      timerId = window.setTimeout(tick, 180);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(resetId);
      window.clearTimeout(timerId);
    };
  }, [currentKey, line1Parts.length, totalCount]);

  const activeCount = isCurrentKey ? state.count : 0;
  const typedLine1 = line1Parts.slice(0, Math.min(activeCount, line1Parts.length)).join('');
  const typedLine2 =
    activeCount > line1Parts.length
      ? line2Parts.slice(0, activeCount - line1Parts.length).join('')
      : '';
  const showCursorLine1 = activeCount <= line1Parts.length;

  return (
    <h1 className={styles.heroTitle} aria-label={`${line1} ${line2}`}>
      <span className={styles.titleLineWrap}>
        <span className={`${styles.titleLine} ${styles.titleLinePlaceholder}`} aria-hidden="true">
          {line1}
        </span>
        <span className={`${styles.titleLine} ${styles.titleLineFirst} ${styles.titleLineTyped}`} aria-hidden="true">
          {typedLine1}
          {showCursorLine1 && (
            <span className={`${styles.typingCursor} ${styles.typingCursorDark}`} />
          )}
        </span>
      </span>{' '}
      <span className={styles.titleLineWrap}>
        <span className={`${styles.titleLine} ${styles.titleLinePlaceholder}`} aria-hidden="true">
          {line2}
        </span>
        <span className={`${styles.titleLine} ${styles.titleLineSecond} ${styles.titleLineTyped}`} aria-hidden="true">
          {typedLine2}
          {!showCursorLine1 && (
            <span className={`${styles.typingCursor} ${styles.typingCursorGreen}`} />
          )}
        </span>
      </span>
    </h1>
  );
}

export function HeroSection({ onOpenBookingModal, settings }: HeroSectionProps) {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const verifiedLabel = {
    en: '100% Verified Doctors',
    hi: '100% सत्यापित डॉक्टर',
    gu: '100% પ્રમાણિત તબીબો',
  }[language];
  const defaultDoctorImage = '/images/doctor-male.jpg';
  const defaultSpecialistImage = '/images/doctor-female.jpg';
  const doctorImage = settings?.heroCard1Image || defaultDoctorImage;
  const specialistImage = settings?.heroCard2Image || defaultSpecialistImage;
  const captionLabels = {
    en: { family: 'Family', doctor: 'Doctor', specialist: 'Specialist' },
    hi: { family: 'परिवार', doctor: 'डॉक्टर', specialist: 'विशेषज्ञ' },
    gu: { family: 'પરિવાર', doctor: 'ડૉક્ટર', specialist: 'નિષ્ણાત' },
  }[language];

  const cards = [
    {
      id: 'consult',
      image: settings?.heroCard3Image || '/images/live-consult.jpg',
      name: settings?.heroCard3Name?.trim() || captionLabels.family,
      alt: 'A family speaking with a doctor by video',
      isLive: true,
    },
    {
      id: 'doctorOne',
      image: doctorImage,
      name: settings?.heroCard1Name?.trim() || (doctorImage === defaultDoctorImage ? 'Dr. Rohan Sharma' : captionLabels.doctor),
      alt: 'Doctor in a clinic',
      isLive: false,
    },
    {
      id: 'doctorTwo',
      image: specialistImage,
      name: settings?.heroCard2Name?.trim() || (specialistImage === defaultSpecialistImage ? 'Dr. Anjali Sharma' : captionLabels.specialist),
      alt: 'Doctor at a consultation desk',
      isLive: false,
    },
  ];

  // Which card index is currently rotated to the front-center 3D slot
  const heroRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Subtle background-only scroll parallax (keeps hero text & images 100% razor-sharp)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafPending = false;
    const updateParallax = () => {
      rafPending = false;
      const rect = hero.getBoundingClientRect();
      const offset = Math.max(0, Math.min(420, -rect.top));
      hero.style.setProperty('--hero-scroll-y', `${offset.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, cards.length]);

  const handleGalleryMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
    setIsPaused(false);
  };

  const getSlotClass = (cardIdx: number) => {
    const offset = (cardIdx - activeIndex + cards.length) % cards.length;
    if (offset === 0) return styles.slotFront;
    if (offset === 1) return styles.slotRight;
    return styles.slotLeft;
  };

  return (
    <section ref={heroRef} className={styles.heroSection} id="home">
      <div className={styles.heroBgDecor} aria-hidden="true">
        <span className={styles.heroDotGrid} />
        <DnaHelixBg />
        <span className={styles.ambientBlobOne} />
        <span className={styles.ambientBlobTwo} />
      </div>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{t.badge}</p>
          <TypewriterTitle
            line1={`${t.titleLine1Part1} ${t.titleLine1Part2}`.trim()}
            line2={`${t.titleLine2} ${t.titleLine3}`.trim()}
          />
          <p className={styles.heroSubtitle}>{t.subtitle}</p>
          <div className={styles.searchAnimWrap}>
            <UniversalSearch />
          </div>
          <div className={styles.heroActions}>
            <button type="button" className={styles.primaryPillBtn} onClick={onOpenBookingModal}>
              <span className={styles.primaryPillText}>{t.ctaPrimary}</span>
              <span className={styles.arrowCircle} aria-hidden="true">→</span>
            </button>
            <a href="#doctor-booking" className={styles.secondaryPillBtn}>
              {language === 'en' ? 'Find Specialists' : language === 'hi' ? 'विशेषज्ञ खोजें' : 'નિષ્ણાત તબીબો શોધો'}
            </a>
          </div>
          <p className={styles.socialProof}>
            <span aria-hidden="true">★★★★★</span>
            {settings?.heroRating && settings.heroReviewsCount && language === 'en'
              ? `${settings.heroRating} from ${settings.heroReviewsCount} patient reviews & verified hospital partners`
              : t.socialProof}
          </p>
        </div>

        <div
          className={styles.gallery}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={resetTilt}
          onPointerMove={handleGalleryMove}
        >
          <div className={styles.galleryHalo} aria-hidden="true" />

          {/* 3D Orbiting Stage */}
          <div
            className={styles.orbitStage}
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            }}
          >
            {cards.map((card, index) => {
              const slotClass = getSlotClass(index);
              const isFront = slotClass === styles.slotFront;
              return (
                <figure
                  key={card.id}
                  className={`${styles.photo} ${slotClass}`}
                  onClick={() => setActiveIndex(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${card.name}${isFront ? ' (featured)' : ' — bring to front'}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                >
                  {card.isLive && (
                    <span className={styles.liveBadge}>
                      <span aria-hidden="true" /> LIVE
                    </span>
                  )}
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes={isFront ? '(max-width: 540px) 62vw, 290px' : '(max-width: 540px) 46vw, 240px'}
                    preload={index === 0}
                  />
                  <figcaption>{card.name}</figcaption>
                </figure>
              );
            })}
          </div>

          <div className={`${styles.featureBadge} ${styles.verifiedBadge}`}>
            <span aria-hidden="true">🛡️</span> {verifiedLabel}
          </div>
          <div className={`${styles.featureBadge} ${styles.pickupBadge}`}>
            <span aria-hidden="true">🧪</span> {t.cardLabTag}
          </div>

          {/* Subtle interactive card indicators */}
          <div className={styles.orbitDots} aria-hidden="true">
            {cards.map((card, index) => (
              <span
                key={`dot-${card.id}`}
                className={`${styles.orbitDot} ${index === activeIndex ? styles.orbitDotActive : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
