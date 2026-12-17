'use client';

<<<<<<< HEAD
import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CmsBannerItem } from '@/lib/home-data';
import styles from './AdSection.module.css';

export type AdSectionSlot = 1 | 2 | 3;

interface AdSectionProps {
  sectionSlot: AdSectionSlot;
  cards?: CmsBannerItem[];
=======
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import type { CmsBannerItem } from '@/lib/home-data';
import styles from './AdSection.module.css';

export type AdPlacement =
  | 'spotlight'
  | 'dual-partners'
  | 'wellness-dark'
  | 'compact-strip';

interface AdSectionProps {
  placement: AdPlacement;
  banner?: CmsBannerItem;
  secondaryBanner?: CmsBannerItem;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  onBookDoctor?: () => void;
  onBookLab?: () => void;
}

<<<<<<< HEAD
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
=======
const DEFAULT_AD_IMAGES = {
  spotlight: '/images/ad-lab-checkup.jpg',
  insurance: '/images/ad-health-insurance.jpg',
  pharmacy: '/images/ad-pharmacy.jpg',
  wellnessDark: '/images/ad-heart-wellness.jpg',
  familyCare: '/images/ad-family-care.jpg',
} as const;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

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

<<<<<<< HEAD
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
=======
const DEFAULT_ADS = {
  en: {
    sponsored: 'Sponsored',
    spotlight: {
      offerBadge: '58% OFF · Limited Time',
      title: 'Full Body Preventive Checkup — 70+ Essential Tests',
      desc: 'Vitamin D, B12, Thyroid, Liver, Kidney & HbA1c panels with free home blood collection within 30 minutes and clear digital reports.',
      price: '₹999',
      oldPrice: '₹2,400',
      cta: 'Book Checkup Now',
      chips: ['70+ Biomarkers', '30-Min Home Pickup', 'Free Report Summary'],
      trustNote: 'NABL & ISO Partner Labs',
      floatStat: '30 Mins',
      floatSub: 'Home collection',
    },
    dual: {
      leftBadge: 'Partner Benefit',
      leftHighlight: 'Up to ₹15,000 Annual OPD Cover',
      leftTitle: 'Cashless OPD & Zero-Wait Health Cover',
      leftDesc: 'Instant reimbursement on doctor consultations, diagnostics, and prescriptions across verified partner clinics.',
      leftCta: 'Explore Plans',
      leftTag: '0% Waiting Period',
      rightBadge: 'Partner Pharmacy',
      rightHighlight: 'Flat 25% OFF First Order',
      rightTitle: 'Genuine Medicines Delivered in 60 Mins',
      rightDesc: 'Upload your Doctor Setu e-prescription and receive sealed cold-chain & daily medicines straight from licensed pharmacies.',
      rightCta: 'Order Medicines',
      rightTag: '100% Authentic Packs',
    },
    dark: {
      badge: 'Cardiac & Diabetes Screening Drive',
      title: 'Keep Your Heart & Sugar Under Expert Control',
      desc: 'Consult MD Cardiologists & Diabetologists at a special camp rate. Includes digital ECG review, blood sugar risk scoring, and nutrition guidance.',
      perks: ['MD Cardiologist Review', 'ECG + HbA1c Check', 'Custom Diet Plan'],
      cta: 'Schedule Specialist Consult',
      price: '₹499',
      priceLabel: 'All-inclusive check',
      floatTag: 'VERIFIED DRIVE',
    },
    family: {
      badge: 'Partner Membership',
      savePill: 'Save ₹4,500+ Yearly',
      title: 'Doctor Setu Family Care Pass — Up to 4 Members',
      desc: 'Unlimited online specialist follow-ups, priority OPD slots with zero waiting line, and flat 20% off every diagnostic lab test.',
      perks: ['4 Family Members', 'Priority Clinic Slots', '20% Off Lab Tests'],
      cta: 'Get Family Pass',
      note: 'Instant digital pass',
    },
  },
  hi: {
    sponsored: 'प्रायोजित विज्ञापन',
    spotlight: {
      offerBadge: '58% छूट · सीमित ऑफर',
      title: 'फुल बॉडी प्रिवेंटिव चेकअप — 70+ जरूरी जांच',
      desc: 'विटामिन D, B12, थायरॉइड, लिवर, किडनी और HbA1c की जांच 30 मिनट में मुफ्त होम कलेक्शन और आसान डिजिटल रिपोर्ट के साथ।',
      price: '₹999',
      oldPrice: '₹2,400',
      cta: 'अभी चेकअप बुक करें',
      chips: ['70+ जांच', '30 मिनट होम पिकअप', 'मुफ्त रिपोर्ट सारांश'],
      trustNote: 'NABL और ISO प्रमाणित लैब',
      floatStat: '30 मिनट',
      floatSub: 'होम सैंपल पिकअप',
    },
    dual: {
      leftBadge: 'पार्टनर हेल्थ बेनिफिट',
      leftHighlight: '₹15,000 तक वार्षिक OPD कवर',
      leftTitle: 'कैशलेस OPD और जीरो-वेट हेल्थ इंश्योरेंस',
      leftDesc: 'पार्टनर क्लीनिक पर डॉक्टर परामर्श, लैब टेस्ट और दवाइयों पर तुरंत कैशलेस लाभ और आसान क्लेम।',
      leftCta: 'प्लान देखें',
      leftTag: 'तुरंत एक्टिवेशन',
      rightBadge: 'पार्टनर फार्मेसी',
      rightHighlight: 'पहले ऑर्डर पर 25% छूट',
      rightTitle: '60 मिनट में असली दवाइयां घर पर पाएं',
      rightDesc: 'अपना Doctor Setu ई-प्रिस्क्रिप्शन अपलोड करें और लाइसेंसी फार्मेसी से सील-पैक दवाइयां घर बैठे मंगाएं।',
      rightCta: 'दवाइयां मंगाएं',
      rightTag: '100% असली दवाइयां',
    },
    dark: {
      badge: 'हृदय और डायबिटीज विशेष जांच अभियान',
      title: 'अपने दिल और शुगर को विशेषज्ञों की देखरेख में रखें',
      desc: 'विशेष कैंप शुल्क पर MD कार्डियोलॉजिस्ट और डायबिटीज विशेषज्ञ से परामर्श लें — डिजिटल ECG समीक्षा और डाइट प्लान के साथ।',
      perks: ['MD कार्डियोलॉजिस्ट सलाह', 'ECG + HbA1c जांच', 'व्यक्तिगत डाइट चार्ट'],
      cta: 'विशेषज्ञ स्लॉट बुक करें',
      price: '₹499',
      priceLabel: 'संपूर्ण विशेष जांच',
      floatTag: 'विशेष स्वास्थ्य कैंप',
    },
    family: {
      badge: 'पार्टनर मेंबरशिप',
      savePill: 'सालाना ₹4,500+ बचाएं',
      title: 'Doctor Setu फैमिली केयर पास — 4 सदस्यों के लिए',
      desc: 'परिवार के 4 सदस्यों के लिए असीमित ऑनलाइन डॉक्टर फॉलो-अप, प्राथमिकता क्लीनिक स्लॉट और हर लैब टेस्ट पर 20% छूट।',
      perks: ['4 परिवार सदस्य', 'प्राथमिकता स्लॉट', 'लैब टेस्ट पर 20% छूट'],
      cta: 'फैमिली पास पाएं',
      note: 'तुरंत डिजिटल कार्ड',
    },
  },
  gu: {
    sponsored: 'પ્રાયોજિત જાહેરાત',
    spotlight: {
      offerBadge: '58% ડિસ્કાઉન્ટ · મર્યાદિત ઓફર',
      title: 'ફુલ બોડી પ્રિવેન્ટિવ ચેકઅપ — 70+ મહત્વપૂર્ણ ટેસ્ટ',
      desc: 'વિટામિન D, B12, થાઇરોઇડ, લિવર, કિડની અને HbA1c તપાસ 30 મિનિટમાં ફ્રી હોમ કલેક્શન અને સરળ ડિજિટલ રિપોર્ટ સાથે.',
      price: '₹999',
      oldPrice: '₹2,400',
      cta: 'અત્યારે જ ચેકઅપ બુક કરો',
      chips: ['70+ બાયોમાર્કર્સ', '30 મિનિટ હોમ પિકઅપ', 'ફ્રી રિપોર્ટ સારાંશ'],
      trustNote: 'NABL અને ISO માન્ય લેબ્સ',
      floatStat: '30 મિનિટ',
      floatSub: 'હોમ સેમ્પલ પિકઅપ',
    },
    dual: {
      leftBadge: 'પાર્ટનર હેલ્થ બેનિફિટ',
      leftHighlight: '₹15,000 સુધી વાર્ષિક OPD કવર',
      leftTitle: 'કેશલેસ OPD અને ઝીરો-વેઇટ હેલ્થ ઇન્શ્યોરન્સ',
      leftDesc: 'પાર્ટનર ક્લિનિક્સમાં ડોક્ટર કન્સલ્ટેશન, લેબ ટેસ્ટ અને દવાઓ પર ઝડપી કેશલેસ લાભ મેળવો.',
      leftCta: 'પ્લાન જુઓ',
      leftTag: 'ઝડપી એક્ટિવેશન',
      rightBadge: 'પાર્ટનર ફાર્મસી',
      rightHighlight: 'પ્રથમ ઓર્ડર પર 25% છૂટ',
      rightTitle: '60 મિનિટમાં અસલી દવાઓ ઘરે મેળવો',
      rightDesc: 'તમારું Doctor Setu ઇ-પ્રિસ્ક્રિપ્શન અપલોડ કરો અને લાઇસન્સ પ્રાપ્ત ફાર્મસીમાંથી સીલ-પેક દવાઓ મંગાવો.',
      rightCta: 'દવાઓ ઓર્ડર કરો',
      rightTag: '100% અસલી દવાઓ',
    },
    dark: {
      badge: 'હાર્ટ અને ડાયાબિટીસ સ્પેશિયલ કેમ્પ',
      title: 'તમારા હૃદય અને શુગરને નિષ્ણાતોની દેખરેખમાં રાખો',
      desc: 'ખાસ કેમ્પ દરે MD કાર્ડિયોલોજિસ્ટ અને ડાયાબિટીસ નિષ્ણાતની સલાહ લો — ECG સમીક્ષા અને ડાયટ માર્ગદર્શન સાથે.',
      perks: ['MD કાર્ડિયોલોજિસ્ટ સલાહ', 'ECG + HbA1c તપાસ', 'પર્સનલ ડાયટ પ્લાન'],
      cta: 'નિષ્ણાત એપોઇન્ટમેન્ટ બુક કરો',
      price: '₹499',
      priceLabel: 'સંપૂર્ણ સ્પેશિયલ પેકેજ',
      floatTag: 'વેરિફાઇડ હેલ્થ કેમ્પ',
    },
    family: {
      badge: 'પાર્ટનર મેમ્બરશિપ',
      savePill: 'વાર્ષિક ₹4,500+ બચાવો',
      title: 'Doctor Setu ફેમિલી કેર પાસ — 4 સભ્યો માટે',
      desc: 'પરિવારના 4 સભ્યો માટે અનલિમિટેડ ઓનલાઇન ફોલો-અપ, પ્રાયોરિટી ક્લિનિક સ્લોટ અને દરેક લેબ ટેસ્ટ પર 20% ડિસ્કાઉન્ટ.',
      perks: ['4 પરિવાર સભ્યો', 'પ્રાયોરિટી સ્લોટ્સ', 'લેબ ટેસ્ટ પર 20% છૂટ'],
      cta: 'ફેમિલી પાસ મેળવો',
      note: 'તુરંત ડિજિટલ કાર્ડ',
    },
  },
} as const;

export function AdSection({
  placement,
  banner,
  secondaryBanner,
  onBookDoctor,
  onBookLab,
}: AdSectionProps) {
  const { language } = useLanguage();
  const copy = DEFAULT_ADS[language] ?? DEFAULT_ADS.en;

  if (placement === 'spotlight') {
    const headline = banner?.title?.trim() || copy.spotlight.title;
    const desc = banner?.subtitle?.trim() || copy.spotlight.desc;
    const linkUrl = banner?.linkUrl?.trim();
    const imageSrc = resolveBannerImage(banner?.imageUrl, DEFAULT_AD_IMAGES.spotlight);

    return (
      <section className={styles.adWrapper} aria-label={copy.sponsored}>
        <div className={styles.adContainer}>
          <div className={styles.spotlightBanner}>
            <div className={styles.spotlightContent}>
              <div className={styles.metaRow}>
                <span className={styles.sponsoredPill}>
                  <span className={styles.sponsoredDot} />
                  {copy.sponsored}
                </span>
                <span className={styles.offerPill}>{copy.spotlight.offerBadge}</span>
              </div>

              <h3 className={styles.spotlightTitle}>{headline}</h3>
              <p className={styles.spotlightDesc}>{desc}</p>

              <div className={styles.spotlightValueRow}>
                <div className={styles.priceBox}>
                  <span className={styles.priceValue}>{copy.spotlight.price}</span>
                  <span className={styles.priceStrike}>{copy.spotlight.oldPrice}</span>
                </div>
                <div className={styles.featureChips}>
                  {copy.spotlight.chips.map((chip) => (
                    <span key={chip} className={styles.featureChip}>
                      ✓ {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.actionRow}>
                {linkUrl ? (
                  <Link href={linkUrl} className={styles.primaryCta}>
                    {copy.spotlight.cta} <span>&rarr;</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={styles.primaryCta}
                    onClick={() => (onBookLab ? onBookLab() : onBookDoctor?.())}
                  >
                    {copy.spotlight.cta} <span>&rarr;</span>
                  </button>
                )}
                <span className={styles.trustCaption}>★ {copy.spotlight.trustNote}</span>
              </div>
            </div>

            <div className={styles.spotlightMedia}>
              <BannerVisual
                src={imageSrc}
                fallback={DEFAULT_AD_IMAGES.spotlight}
                alt={headline}
                sizes="(max-width: 960px) 100vw, 48vw"
              />
              <div className={styles.spotlightMediaScrim} />
              <div className={styles.mediaFloatPill}>
                <div>
                  <div className={styles.mediaFloatStat}>{copy.spotlight.floatStat}</div>
                  <div className={styles.mediaFloatSub}>{copy.spotlight.floatSub}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (placement === 'dual-partners') {
    const leftTitle = banner?.title?.trim() || copy.dual.leftTitle;
    const leftDesc = banner?.subtitle?.trim() || copy.dual.leftDesc;
    const leftLink = banner?.linkUrl?.trim();
    const leftImage = resolveBannerImage(banner?.imageUrl, DEFAULT_AD_IMAGES.insurance);

    const rightTitle = secondaryBanner?.title?.trim() || copy.dual.rightTitle;
    const rightDesc = secondaryBanner?.subtitle?.trim() || copy.dual.rightDesc;
    const rightLink = secondaryBanner?.linkUrl?.trim();
    const rightImage = resolveBannerImage(secondaryBanner?.imageUrl, DEFAULT_AD_IMAGES.pharmacy);

    return (
      <section className={styles.adWrapper} aria-label={copy.sponsored}>
        <div className={styles.adContainer}>
          <div className={styles.dualGrid}>
            <article className={styles.partnerBigCard}>
              <div className={styles.partnerMedia}>
                <BannerVisual
                  src={leftImage}
                  fallback={DEFAULT_AD_IMAGES.insurance}
                  alt={leftTitle}
                  sizes="(max-width: 960px) 100vw, 50vw"
                />
                <div className={styles.partnerMediaScrim} />
                <div className={styles.partnerMediaTopRow}>
                  <span className={styles.glassSponsoredBadge}>
                    <span className={styles.sponsoredDot} />
                    {copy.sponsored} · {copy.dual.leftBadge}
                  </span>
                </div>
                <span className={styles.partnerHighlightOverPhoto}>{copy.dual.leftHighlight}</span>
              </div>

              <div className={styles.partnerBody}>
                <div>
                  <h3 className={styles.partnerTitle}>{leftTitle}</h3>
                  <p className={styles.partnerDesc}>{leftDesc}</p>
                </div>

                <div className={styles.partnerFooter}>
                  <span className={styles.partnerTagMuted}>✓ {copy.dual.leftTag}</span>
                  {leftLink ? (
                    <Link href={leftLink} className={styles.partnerCta}>
                      {copy.dual.leftCta} &rarr;
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={styles.partnerCta}
                      onClick={() => onBookDoctor?.()}
                    >
                      {copy.dual.leftCta} &rarr;
                    </button>
                  )}
                </div>
              </div>
            </article>

            <article className={styles.partnerBigCard}>
              <div className={styles.partnerMedia}>
                <BannerVisual
                  src={rightImage}
                  fallback={DEFAULT_AD_IMAGES.pharmacy}
                  alt={rightTitle}
                  sizes="(max-width: 960px) 100vw, 50vw"
                />
                <div className={styles.partnerMediaScrim} />
                <div className={styles.partnerMediaTopRow}>
                  <span className={styles.glassSponsoredBadge}>
                    <span className={styles.sponsoredDot} />
                    {copy.sponsored} · {copy.dual.rightBadge}
                  </span>
                </div>
                <span className={styles.partnerHighlightOverPhoto}>{copy.dual.rightHighlight}</span>
              </div>

              <div className={styles.partnerBody}>
                <div>
                  <h3 className={styles.partnerTitle}>{rightTitle}</h3>
                  <p className={styles.partnerDesc}>{rightDesc}</p>
                </div>

                <div className={styles.partnerFooter}>
                  <span className={styles.partnerTagMuted}>✓ {copy.dual.rightTag}</span>
                  {rightLink ? (
                    <Link href={rightLink} className={styles.partnerCta}>
                      {copy.dual.rightCta} &rarr;
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={styles.partnerCta}
                      onClick={() => (onBookLab ? onBookLab() : onBookDoctor?.())}
                    >
                      {copy.dual.rightCta} &rarr;
                    </button>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    );
  }

  if (placement === 'wellness-dark') {
    const darkTitle = banner?.title?.trim() || copy.dark.title;
    const darkDesc = banner?.subtitle?.trim() || copy.dark.desc;
    const darkLink = banner?.linkUrl?.trim();
    const darkImage = resolveBannerImage(banner?.imageUrl, DEFAULT_AD_IMAGES.wellnessDark);

    return (
      <section className={styles.adWrapper} aria-label={copy.sponsored}>
        <div className={styles.adContainer}>
          <div className={styles.darkBigBanner}>
            <div className={styles.darkGlow} />

            <div className={styles.darkContent}>
              <span className={styles.darkSponsoredPill}>
                <span className={styles.sponsoredDot} />
                {copy.dark.badge} · {copy.sponsored}
              </span>
              <h3 className={styles.darkTitle}>{darkTitle}</h3>
              <p className={styles.darkDesc}>{darkDesc}</p>

              <div className={styles.darkPerkRow}>
                {copy.dark.perks.map((perk) => (
                  <span key={perk} className={styles.darkPerkPill}>
                    ✓ {perk}
                  </span>
                ))}
              </div>

              <div className={styles.darkActionRow}>
                {darkLink ? (
                  <Link href={darkLink} className={styles.darkCta}>
                    {copy.dark.cta} &rarr;
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={styles.darkCta}
                    onClick={() => onBookDoctor?.()}
                  >
                    {copy.dark.cta} &rarr;
                  </button>
                )}

                <div className={styles.darkPriceHighlight}>
                  <span className={styles.darkPriceBig}>{copy.dark.price}</span>
                  <span className={styles.darkPriceLabel}>{copy.dark.priceLabel}</span>
                </div>
              </div>
            </div>

            <div className={styles.darkMedia}>
              <BannerVisual
                src={darkImage}
                fallback={DEFAULT_AD_IMAGES.wellnessDark}
                alt={darkTitle}
                sizes="(max-width: 960px) 100vw, 48vw"
              />
              <div className={styles.darkMediaScrim} />
              <span className={styles.darkFloatBadge}>{copy.dark.floatTag}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // compact-strip -> Upgraded Family Care Lifestyle Big Banner
  const familyTitle = banner?.title?.trim() || copy.family.title;
  const familyDesc = banner?.subtitle?.trim() || copy.family.desc;
  const familyLink = banner?.linkUrl?.trim();
  const familyImage = resolveBannerImage(banner?.imageUrl, DEFAULT_AD_IMAGES.familyCare);

  return (
    <section className={styles.adWrapper} aria-label={copy.sponsored}>
      <div className={styles.adContainer}>
        <div className={styles.familyBigBanner}>
          <div className={styles.familyMedia}>
            <BannerVisual
              src={familyImage}
              fallback={DEFAULT_AD_IMAGES.familyCare}
              alt={familyTitle}
              sizes="(max-width: 960px) 100vw, 46vw"
            />
            <div className={styles.familyMediaScrim} />
            <span className={styles.familySavePill}>{copy.family.savePill}</span>
          </div>

          <div className={styles.familyContent}>
            <div className={styles.metaRow}>
              <span className={styles.sponsoredPill}>
                <span className={styles.sponsoredDot} />
                {copy.family.badge} · {copy.sponsored}
              </span>
            </div>

            <h3 className={styles.familyTitle}>{familyTitle}</h3>
            <p className={styles.familyDesc}>{familyDesc}</p>

            <div className={styles.featureChips}>
              {copy.family.perks.map((perk) => (
                <span key={perk} className={styles.featureChip}>
                  ✓ {perk}
                </span>
              ))}
            </div>

            <div className={styles.actionRow}>
              {familyLink ? (
                <Link href={familyLink} className={styles.primaryCta}>
                  {copy.family.cta} &rarr;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                </Link>
              ) : (
                <button
                  type="button"
<<<<<<< HEAD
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
=======
                  className={styles.primaryCta}
                  onClick={() => onBookDoctor?.()}
                >
                  {copy.family.cta} &rarr;
                </button>
              )}
              <span className={styles.trustCaption}>★ {copy.family.note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
