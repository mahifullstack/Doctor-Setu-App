'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CmsBannerItem } from '@/lib/home-data';
import styles from './AdSection.module.css';

export type AdSectionSlot = 1 | 2 | 3;

interface AdSectionProps {
  sectionSlot: AdSectionSlot;
  cards?: CmsBannerItem[];
  onBookDoctor?: () => void;
  onBookLab?: () => void;
}

interface NormalizedSlide {
  id: string;
  statusBadge: string;
  title: string;
  description: string;
  actualPrice: string;
  discountedPrice: string;
  tags: string[];
  buttonText: string;
  smallText: string;
  imageBadge: string;
  imageBadgePos: 'top' | 'bottom';
  imageUrl: string;
  linkUrl: string;
}

const DEFAULT_SECTION_SLIDES: Record<AdSectionSlot, NormalizedSlide> = {
  1: {
    id: 'default-sec-1',
    statusBadge: '58% OFF · LIMITED TIME',
    title: 'Full Body Preventive Checkup — 70+ Essential Tests',
    description:
      'Vitamin D, B12, Thyroid, Liver, Kidney & HbA1c panels with free home blood collection within 30 minutes and clear digital reports.',
    actualPrice: '₹2,400',
    discountedPrice: '₹999',
    tags: ['70+ Biomarkers', '30-Min Home Pickup', 'Free Report Summary'],
    buttonText: 'Book Checkup Now',
    smallText: 'NABL & ISO Partner Labs',
    imageBadge: '30 Mins · Home collection',
    imageBadgePos: 'bottom',
    imageUrl: '/images/ad-lab-checkup.jpg',
    linkUrl: '',
  },
  2: {
    id: 'default-sec-2',
    statusBadge: 'CARDIAC & DIABETIC DRIVE',
    title: 'Keep Your Heart & Sugar Under Expert Control',
    description:
      'Consult MD Cardiologists & Diabetologists at a special camp rate. Includes digital ECG review, blood sugar risk scoring, and nutrition guidance.',
    actualPrice: '₹999',
    discountedPrice: '₹499',
    tags: ['MD Cardiologist Review', 'ECG + HbA1c Check', 'Custom Diet Plan'],
    buttonText: 'Schedule Specialist Consult',
    smallText: 'All-inclusive check',
    imageBadge: 'Verified Drive',
    imageBadgePos: 'bottom',
    imageUrl: '/images/ad-heart-wellness.jpg',
    linkUrl: '',
  },
  3: {
    id: 'default-sec-3',
    statusBadge: 'PARTNER MEMBERSHIP',
    title: 'Doctor Setu Family Care Pass — Up to 4 Members',
    description:
      'Unlimited online specialist follow-ups, priority OPD slots with zero waiting line, and flat 20% off every diagnostic lab test.',
    actualPrice: '₹4,500',
    discountedPrice: '₹1,499',
    tags: ['4 Family Members', 'Priority Clinic Slots', '20% Off Lab Tests'],
    buttonText: 'Get Family Pass',
    smallText: 'Instant digital pass',
    imageBadge: 'Save ₹4,500+ Yearly',
    imageBadgePos: 'bottom',
    imageUrl: '/images/ad-family-care.jpg',
    linkUrl: '',
  },
};

function formatPriceWithRupee(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('₹') ? trimmed : `₹${trimmed}`;
}

function resolveBannerImage(rawUrl: string | undefined, fallback: string): string {
  const cleaned = rawUrl?.trim();
  if (!cleaned) return fallback;
  if (cleaned.startsWith('/') || cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return cleaned;
  }
  return fallback;
}

function BannerVisual({
  src,
  fallback,
  alt,
  sizes,
}: {
  src: string;
  fallback: string;
  alt: string;
  sizes: string;
}) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const resolvedSrc = erroredSrc === src ? fallback : src;

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={styles.bannerPhoto}
      style={{ objectFit: 'cover' }}
      onError={() => setErroredSrc(src)}
    />
  );
}

export const AdSection: React.FC<AdSectionProps> = ({
  sectionSlot,
  cards = [],
  onBookDoctor,
  onBookLab,
}) => {
  const defaultSlide = DEFAULT_SECTION_SLIDES[sectionSlot];

  const slides = useMemo<NormalizedSlide[]>(() => {
    const slotCards = cards
      .filter((c) => (c.sectionSlot || 1) === sectionSlot)
      .slice(0, 3);

    if (slotCards.length === 0) {
      return [defaultSlide];
    }

    // Priority card displays first before sliding & auto-sliding
    const sorted = [...slotCards].sort(
      (a, b) => Number(Boolean(b.isPriority)) - Number(Boolean(a.isPriority))
    );

    return sorted.map((c) => ({
      id: c.id,
      statusBadge: c.statusBadge ?? '',
      title: c.title,
      description: (c.subtitle ?? '').slice(0, 148),
      actualPrice: c.actualPrice ?? '',
      discountedPrice: c.discountedPrice ?? '',
      tags: Array.isArray(c.tags) ? c.tags.slice(0, 3) : [],
      buttonText: c.buttonText || 'Book Now',
      smallText: c.smallText ?? '',
      imageBadge: c.imageBadge ?? '',
      imageBadgePos: c.imageBadgePos === 'top' ? 'top' : 'bottom',
      imageUrl: resolveBannerImage(c.imageUrl, defaultSlide.imageUrl),
      linkUrl: c.linkUrl || '',
    }));
  }, [cards, sectionSlot, defaultSlide]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = activeIndex >= slides.length ? 0 : activeIndex;

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  const slide = slides[safeIndex] || defaultSlide;

  const handleDefaultAction = () => {
    if (sectionSlot === 1) {
      onBookLab?.();
    } else {
      onBookDoctor?.();
    }
  };

  // Split imageBadge into two lines if it contains " · " or " | " so it matches the 2-line floating stat card
  const badgeParts = slide.imageBadge.split(/\s*[·|]\s*/);
  const badgeMain = badgeParts[0] || '';
  const badgeSub = badgeParts.slice(1).join(' · ');

  return (
    <section
      className={styles.adWrapper}
      aria-label={`Sponsored Healthcare Section ${sectionSlot}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={`${styles.adContainer} ${styles.sliderContainer}`}>
        {slides.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.sliderNavBtn} ${styles.sliderPrev}`}
              onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
              aria-label="Previous ad slide"
            >
              ‹
            </button>
            <button
              type="button"
              className={`${styles.sliderNavBtn} ${styles.sliderNext}`}
              onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
              aria-label="Next ad slide"
            >
              ›
            </button>
          </>
        )}

        <div className={styles.spotlightBanner}>
          <div className={styles.spotlightContent}>
            <div className={styles.metaRow}>
              <span className={styles.sponsoredPill}>
                <span className={styles.sponsoredDot}></span>
                Sponsored
              </span>
              {slide.statusBadge && (
                <span className={styles.offerPill}>{slide.statusBadge}</span>
              )}
            </div>

            <h3 className={styles.spotlightTitle}>{slide.title}</h3>
            {slide.description && (
              <p className={styles.spotlightDesc}>{slide.description}</p>
            )}

            {(slide.discountedPrice || slide.actualPrice) && (
              <div className={styles.spotlightValueRow}>
                <div className={styles.priceBox}>
                  {slide.discountedPrice ? (
                    <>
                      <span className={styles.priceValue}>
                        {formatPriceWithRupee(slide.discountedPrice)}
                      </span>
                      {slide.actualPrice && (
                        <span className={styles.priceStrike}>
                          {formatPriceWithRupee(slide.actualPrice)}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className={styles.priceValue}>
                      {formatPriceWithRupee(slide.actualPrice)}
                    </span>
                  )}
                </div>
              </div>
            )}

            {slide.tags.length > 0 && (
              <div className={styles.featureChips}>
                {slide.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className={styles.featureChip}>
                    ✓ {tag}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.actionRow}>
              {slide.linkUrl ? (
                <Link href={slide.linkUrl} className={styles.primaryCta}>
                  <span>{slide.buttonText}</span>
                  <span>→</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleDefaultAction}
                  className={styles.primaryCta}
                >
                  <span>{slide.buttonText}</span>
                  <span>→</span>
                </button>
              )}

              {slide.smallText && (
                <span className={styles.trustNote}>★ {slide.smallText}</span>
              )}
            </div>
          </div>

          <div className={styles.spotlightMedia}>
            <BannerVisual
              src={slide.imageUrl}
              fallback={defaultSlide.imageUrl}
              alt={slide.title}
              sizes="(max-width: 900px) 100vw, 560px"
            />
            <div className={styles.spotlightMediaScrim} />
            {slide.imageBadge && (
              <div
                className={styles.mediaFloatPill}
                style={
                  slide.imageBadgePos === 'top'
                    ? { top: '1.25rem', bottom: 'auto' }
                    : { bottom: '1.25rem', top: 'auto' }
                }
              >
                <div>
                  <div className={styles.mediaFloatStat}>{badgeMain}</div>
                  {badgeSub && <div className={styles.mediaFloatSub}>{badgeSub}</div>}
                </div>
              </div>
            )}
          </div>
        </div>

        {slides.length > 1 && (
          <div className={styles.sliderDots} role="tablist" aria-label="Ad slides">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Slide ${idx + 1}`}
                className={`${styles.sliderDot} ${idx === safeIndex ? styles.sliderDotActive : ''
                  }`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
