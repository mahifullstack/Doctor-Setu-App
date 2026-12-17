'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
import type { Doctor } from '@/models';
import { SearchableSelect } from '@/views/components/SearchableSelect/SearchableSelect';
import styles from '@/views/panel/Panel.module.css';

interface AdminBannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
  sectionSlot: 1 | 2 | 3;
  isPriority: boolean;
  statusBadge: string;
  actualPrice: string;
  discountedPrice: string;
  tags: string[];
  buttonText: string;
  smallText: string;
  imageBadge: string;
  imageBadgePos: 'top' | 'bottom';
}

interface CmsPayload {
  banners: AdminBannerItem[];
  faqs: { id: string; question: string; answer: string }[];
  testimonials: { id: string; name: string; role: string; quote: string; rating: number }[];
  pages: { id: string; slug: string; title: string; content: string }[];
  settings?: Record<string, string>;
=======
import styles from '@/views/panel/Panel.module.css';

interface CmsPayload {
  banners: { id: string; title: string; subtitle: string; imageUrl: string; linkUrl: string }[];
  faqs: { id: string; question: string; answer: string }[];
  testimonials: { id: string; name: string; role: string; quote: string; rating: number }[];
  pages: { id: string; slug: string; title: string; content: string }[];
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
}

const DEFAULT_SLOT_THUMBNAILS = [
  '/images/ad-lab-checkup.jpg',
  '/images/ad-health-insurance.jpg',
  '/images/ad-heart-wellness.jpg',
  '/images/ad-family-care.jpg',
  '/images/ad-pharmacy.jpg',
];

function safePreviewUrl(raw: string | undefined, slotIndex: number): string {
  const cleaned = raw?.trim();
  if (
    cleaned &&
    (cleaned.startsWith('/') || cleaned.startsWith('http://') || cleaned.startsWith('https://'))
  ) {
    return cleaned;
  }
  return DEFAULT_SLOT_THUMBNAILS[slotIndex] || '/images/ad-lab-checkup.jpg';
}

export default function AdminCmsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
  const [tab, setTab] = useState<'banner' | 'hero' | 'featured-doctor' | 'faq' | 'testimonial' | 'page'>('banner');
  const [doctorsList, setDoctorsList] = useState<Doctor[]>([]);
  const [featuredDoctorId, setFeaturedDoctorId] = useState('');
=======
  const [tab, setTab] = useState<'banner' | 'faq' | 'testimonial' | 'page'>('banner');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [cms, setCms] = useState<CmsPayload>({
    banners: [],
    faqs: [],
    testimonials: [],
    pages: [],
<<<<<<< HEAD
    settings: {},
  });

  // Hero 3-cards state
  const [heroCard1Name, setHeroCard1Name] = useState('');
  const [heroCard1Image, setHeroCard1Image] = useState('/images/doctor-male.jpg');
  const [heroCard1File, setHeroCard1File] = useState<File | null>(null);
  const [heroCard1Preview, setHeroCard1Preview] = useState('');
  const [heroCard2Name, setHeroCard2Name] = useState('');
  const [heroCard2Image, setHeroCard2Image] = useState('/images/doctor-female.jpg');
  const [heroCard2File, setHeroCard2File] = useState<File | null>(null);
  const [heroCard2Preview, setHeroCard2Preview] = useState('');
  const [heroCard3Name, setHeroCard3Name] = useState('');
  const [heroCard3Image, setHeroCard3Image] = useState('/images/live-consult.jpg');
  const [heroCard3File, setHeroCard3File] = useState<File | null>(null);
  const [heroCard3Preview, setHeroCard3Preview] = useState('');

  // Banner / Ad Card form fields
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [sectionSlot, setSectionSlot] = useState<1 | 2 | 3>(1);
  const [isPriorityCard, setIsPriorityCard] = useState(false);
  const [statusBadge, setStatusBadge] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [actualPrice, setActualPrice] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState('');
  const [tag1, setTag1] = useState('');
  const [tag2, setTag2] = useState('');
  const [tag3, setTag3] = useState('');
  const [buttonText, setButtonText] = useState('');
  const [smallText, setSmallText] = useState('');
  const [imageBadge, setImageBadge] = useState('');
  const [imageBadgePos, setImageBadgePos] = useState<'top' | 'bottom'>('bottom');
=======
  });

  // Form fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

<<<<<<< HEAD
  // 3 Main Ad Section Priorities (1, 2, 3)
  const [sec1Priority, setSec1Priority] = useState('1');
  const [sec2Priority, setSec2Priority] = useState('2');
  const [sec3Priority, setSec3Priority] = useState('3');

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('Patient');
  const [tQuote, setTQuote] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pTitle, setPTitle] = useState('');
  const [pContent, setPContent] = useState('');
  const [saving, setSaving] = useState(false);
<<<<<<< HEAD


  const syncHeroFromSettings = useCallback((s?: Record<string, string>) => {
    if (!s) return;
    if (s.heroCard1Name !== undefined) setHeroCard1Name(s.heroCard1Name);
    if (s.heroCard1Image) setHeroCard1Image(s.heroCard1Image);
    if (s.heroCard2Name !== undefined) setHeroCard2Name(s.heroCard2Name);
    if (s.heroCard2Image) setHeroCard2Image(s.heroCard2Image);
    if (s.heroCard3Name !== undefined) setHeroCard3Name(s.heroCard3Name);
    if (s.heroCard3Image) setHeroCard3Image(s.heroCard3Image);
    if (s.adSection1Priority) setSec1Priority(s.adSection1Priority);
    if (s.adSection2Priority) setSec2Priority(s.adSection2Priority);
    if (s.adSection3Priority) setSec3Priority(s.adSection3Priority);
    if (s.featuredVisualizerDoctorId !== undefined) {
      setFeaturedDoctorId(s.featuredVisualizerDoctorId);
    }
  }, []);
=======
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const load = useCallback(async () => {
    const res = await fetch('/api/admin/cms');
    const json = (await res.json()) as { success: boolean; data: CmsPayload | null };
<<<<<<< HEAD
    if (json.success && json.data) {
      setCms(json.data);
      syncHeroFromSettings(json.data.settings);
    }
  }, [syncHeroFromSettings]);
=======
    if (json.success && json.data) setCms(json.data);
  }, []);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  useEffect(() => {
    let active = true;
    fetch('/api/admin/cms')
      .then((res) => res.json())
      .then((json: { success: boolean; data: CmsPayload | null }) => {
<<<<<<< HEAD
        if (active && json.success && json.data) {
          setCms(json.data);
          syncHeroFromSettings(json.data.settings);
        }
      })
      .catch(() => { });
    fetch('/api/public/doctors?limit=24')
      .then((res) => res.json())
      .then((json: { success?: boolean; data?: { doctors?: Doctor[] } }) => {
        if (active && json.success && Array.isArray(json.data?.doctors)) {
          setDoctorsList(json.data.doctors);
        }
=======
        if (active && json.success && json.data) setCms(json.data);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      })
      .catch(() => {});
    return () => {
      active = false;
    };
<<<<<<< HEAD
  }, [syncHeroFromSettings]);
=======
  }, []);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
<<<<<<< HEAD
=======
    setStatusMsg(null);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    try {
      let res: Response;

<<<<<<< HEAD
      if (tab === 'hero') {
        const fd = new FormData();
        fd.append('kind', 'hero-cards');
        fd.append('card1Name', heroCard1Name);
        fd.append('card1ImageUrl', heroCard1Image);
        if (heroCard1File) fd.append('card1Image', heroCard1File);
        fd.append('card2Name', heroCard2Name);
        fd.append('card2ImageUrl', heroCard2Image);
        if (heroCard2File) fd.append('card2Image', heroCard2File);
        fd.append('card3Name', heroCard3Name);
        fd.append('card3ImageUrl', heroCard3Image);
        if (heroCard3File) fd.append('card3Image', heroCard3File);
        res = await fetch('/api/admin/cms', { method: 'POST', body: fd });
      } else if (tab === 'banner') {
        const tagsList = [tag1.trim(), tag2.trim(), tag3.trim()].filter(Boolean).slice(0, 3);
        if (!bannerFile && !imageUrl.trim()) {
          showToast('Card image is required (upload a file or enter an image URL).', 'error');
          setSaving(false);
          return;
        }
        const method = editingBannerId ? 'PATCH' : 'POST';
        if (bannerFile) {
          const fd = new FormData();
          fd.append('kind', editingBannerId ? 'update-banner' : 'banner');
          if (editingBannerId) fd.append('id', editingBannerId);
          fd.append('sectionSlot', String(sectionSlot));
          fd.append('isPriority', String(isPriorityCard));
          fd.append('statusBadge', statusBadge);
          fd.append('title', title);
          fd.append('subtitle', subtitle);
          fd.append('actualPrice', actualPrice);
          fd.append('discountedPrice', discountedPrice);
          fd.append('tags', tagsList.join(','));
          fd.append('buttonText', buttonText);
          fd.append('smallText', smallText);
          fd.append('imageBadge', imageBadge);
          fd.append('imageBadgePos', imageBadgePos);
          fd.append('imageUrl', imageUrl);
          fd.append('linkUrl', linkUrl);
          fd.append('image', bannerFile);
          res = await fetch('/api/admin/cms', { method, body: fd });
        } else {
          res = await fetch('/api/admin/cms', {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: editingBannerId ? 'update-banner' : 'banner',
              ...(editingBannerId ? { id: editingBannerId } : {}),
              sectionSlot,
              isPriority: isPriorityCard,
              statusBadge,
              title,
              subtitle,
              actualPrice,
              discountedPrice,
              tags: tagsList,
              buttonText,
              smallText,
              imageBadge,
              imageBadgePos,
              imageUrl,
              linkUrl,
            }),
          });
        }
      } else {
        let payload: Record<string, unknown> = {};
        if (tab === 'faq') {
          payload = { kind: 'faq', question, answer };
        } else if (tab === 'testimonial') {
          payload = { kind: 'testimonial', name: tName, role: tRole, quote: tQuote, rating: 5 };
        } else if (tab === 'featured-doctor') {
          payload = { kind: 'settings', items: { featuredVisualizerDoctorId: featuredDoctorId } };
=======
      if (tab === 'banner' && bannerFile) {
        const fd = new FormData();
        fd.append('kind', 'banner');
        fd.append('title', title);
        fd.append('subtitle', subtitle);
        fd.append('imageUrl', imageUrl);
        fd.append('linkUrl', linkUrl);
        fd.append('image', bannerFile);
        res = await fetch('/api/admin/cms', { method: 'POST', body: fd });
      } else {
        let payload: Record<string, unknown> = {};
        if (tab === 'banner') {
          payload = { kind: 'banner', title, subtitle, imageUrl, linkUrl };
        } else if (tab === 'faq') {
          payload = { kind: 'faq', question, answer };
        } else if (tab === 'testimonial') {
          payload = { kind: 'testimonial', name: tName, role: tRole, quote: tQuote, rating: 5 };
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        } else {
          payload = { kind: 'page', slug: pSlug, title: pTitle, content: pContent };
        }

        res = await fetch('/api/admin/cms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const json = (await res.json()) as { success: boolean; error?: string };
      if (!res.ok || !json.success) {
<<<<<<< HEAD
        showToast(json.error || 'Failed to save CMS entry.', 'error');
        return;
      }

      setEditingBannerId(null);
      setStatusBadge('');
      setTitle('');
      setSubtitle('');
      setActualPrice('');
      setDiscountedPrice('');
      setTag1('');
      setTag2('');
      setTag3('');
      setButtonText('');
      setSmallText('');
      setImageBadge('');
      setImageBadgePos('bottom');
      setIsPriorityCard(false);
=======
        setStatusMsg({ type: 'err', text: json.error || 'Failed to save CMS entry.' });
        return;
      }

      setTitle('');
      setSubtitle('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      setImageUrl('');
      setLinkUrl('');
      setBannerFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setQuestion('');
      setAnswer('');
      setTName('');
      setTQuote('');
      setPSlug('');
      setPTitle('');
      setPContent('');
<<<<<<< HEAD
      setHeroCard1File(null);
      setHeroCard2File(null);
      setHeroCard3File(null);
      setHeroCard1Preview('');
      setHeroCard2Preview('');
      setHeroCard3Preview('');
      showToast(`Saved ${tab} and updated live site.`, 'success');
=======
      setStatusMsg({ type: 'ok', text: `Saved ${tab} and updated live site.` });
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      await load();
    } finally {
      setSaving(false);
    }
  };

<<<<<<< HEAD
  const resetBannerForm = () => {
    setEditingBannerId(null);
    setStatusBadge('');
    setTitle('');
    setSubtitle('');
    setActualPrice('');
    setDiscountedPrice('');
    setTag1('');
    setTag2('');
    setTag3('');
    setButtonText('');
    setSmallText('');
    setImageBadge('');
    setImageBadgePos('bottom');
    setIsPriorityCard(false);
    setImageUrl('');
    setLinkUrl('');
    setBannerFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startEditBanner = (b: AdminBannerItem) => {
    setEditingBannerId(b.id);
    setSectionSlot(b.sectionSlot || 1);
    setIsPriorityCard(Boolean(b.isPriority));
    setStatusBadge(b.statusBadge || '');
    setTitle(b.title || '');
    setSubtitle(b.subtitle || '');
    setActualPrice(b.actualPrice || '');
    setDiscountedPrice(b.discountedPrice || '');
    setTag1(b.tags?.[0] || '');
    setTag2(b.tags?.[1] || '');
    setTag3(b.tags?.[2] || '');
    setButtonText(b.buttonText || '');
    setSmallText(b.smallText || '');
    setImageBadge(b.imageBadge || '');
    setImageBadgePos(b.imageBadgePos === 'top' ? 'top' : 'bottom');
    setImageUrl(b.imageUrl || '');
    setLinkUrl(b.linkUrl || '');
    setBannerFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (kind: string, id: string) => {
    if (!window.confirm(`Are you sure you want to delete this ${kind}?`)) {
      return;
    }
=======
  const remove = async (kind: string, id: string) => {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    await fetch(`/api/admin/cms?kind=${kind}&id=${id}`, { method: 'DELETE' });
    load();
  };

<<<<<<< HEAD
  const setPriorityCard = async (id: string) => {
    const res = await fetch('/api/admin/cms', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'card-priority', id }),
    });
    if (res.ok) {
      showToast('Updated priority card for this section.', 'success');
      await load();
    }
  };

  const saveSectionPriorities = async () => {
    if (new Set([sec1Priority, sec2Priority, sec3Priority]).size !== 3) {
      showToast('Each section must have a unique priority (1, 2, and 3).', 'error');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'settings',
          items: {
            adSection1Priority: sec1Priority,
            adSection2Priority: sec2Priority,
            adSection3Priority: sec3Priority,
          },
        }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (!res.ok || !json.success) {
        showToast(json.error || 'Failed to save section priorities.', 'error');
        return;
      }
      showToast('Saved unique section priorities (1, 2, 3) for home page.', 'success');
      await load();
    } finally {
      setSaving(false);
    }
  };

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>CMS Manager</h1>
          <p className={styles.pageSubtitle}>Manage Big Ad Banners, FAQs, Testimonials, and Static Pages.</p>
        </div>
      </div>

      <div className={styles.toolbar}>
<<<<<<< HEAD
        {(['banner', 'hero', 'featured-doctor', 'faq', 'testimonial', 'page'] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            className={`${styles.btn} ${tab === t ? styles.btnPrimary : ''}`}
            onClick={() => {
              setTab(t);
            }}
          >
            {t === 'hero'
              ? 'HERO 3 CARDS'
              : t === 'featured-doctor'
                ? 'FEATURED DOCTOR'
                : t.toUpperCase()}
=======
        {(['banner', 'faq', 'testimonial', 'page'] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`${styles.btn} ${tab === t ? styles.btnPrimary : ''}`}
            onClick={() => {
              setTab(t);
              setStatusMsg(null);
            }}
          >
            {t.toUpperCase()}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          </button>
        ))}
      </div>

<<<<<<< HEAD
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>
          {tab === 'hero'
            ? 'Homepage Hero 3 Cards (Photos & Names)'
            : tab === 'featured-doctor'
              ? 'Homepage Featured Specialist Ad Card'
              : tab === 'banner' && editingBannerId
                ? 'Edit Ad Card'
                : `Add ${tab.toUpperCase()}`}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {tab === 'hero' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
              {[
                {
                  idx: 1,
                  label: 'Card 1 (Upper Doctor)',
                  nameVal: heroCard1Name,
                  setName: setHeroCard1Name,
                  imgVal: heroCard1Image,
                  setImg: setHeroCard1Image,
                  setFile: setHeroCard1File,
                  previewVal: heroCard1Preview,
                  setPreview: setHeroCard1Preview,
                  placeholderName: 'e.g. DR. ROHAN • CARDIOLOGY',
                },
                {
                  idx: 2,
                  label: 'Card 2 (Lower Doctor)',
                  nameVal: heroCard2Name,
                  setName: setHeroCard2Name,
                  imgVal: heroCard2Image,
                  setImg: setHeroCard2Image,
                  setFile: setHeroCard2File,
                  previewVal: heroCard2Preview,
                  setPreview: setHeroCard2Preview,
                  placeholderName: 'e.g. DR. ANJALI • PEDIATRICS',
                },
                {
                  idx: 3,
                  label: 'Card 3 (Main Consultation Photo)',
                  nameVal: heroCard3Name,
                  setName: setHeroCard3Name,
                  imgVal: heroCard3Image,
                  setImg: setHeroCard3Image,
                  setFile: setHeroCard3File,
                  previewVal: heroCard3Preview,
                  setPreview: setHeroCard3Preview,
                  placeholderName: 'e.g. LIVE TELE-CONSULT • 1080P HD',
                },
              ].map((card) => {
                const displaySrc = card.previewVal || safePreviewUrl(card.imgVal, card.idx - 1);
                return (
                  <div
                    key={card.idx}
                    style={{
                      border: '1px solid var(--border-light)',
                      borderRadius: '12px',
                      padding: '0.9rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem',
                      background: '#fafcfb',
                    }}
                  >
                    <strong style={{ fontSize: '0.9rem' }}>{card.label}</strong>
                    <Image
                      src={displaySrc}
                      alt={card.label}
                      width={220}
                      height={140}
                      unoptimized={displaySrc.startsWith('data:')}
                      style={{
                        width: '100%',
                        height: '140px',
                        objectFit: 'cover',
                        borderRadius: '10px',
                        border: '1px solid var(--border-light)',
                      }}
                    />
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Card Name / Tag
                    </label>
                    <input
                      className={styles.input}
                      placeholder={card.placeholderName}
                      value={card.nameVal}
                      onChange={(e) => card.setName(e.target.value)}
                    />
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Upload New Photo (JPG / PNG / WEBP)
                    </label>
                    <input
                      type="file"
                      aria-label={`Upload image for ${card.label}`}
                      accept="image/jpeg,image/png,image/webp"
                      className={styles.input}
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        card.setFile(file);
                        if (!file) {
                          card.setPreview('');
                          return;
                        }
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            card.setPreview(reader.result);
                          }
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Or Image URL
                    </label>
                    <input
                      className={styles.input}
                      placeholder="/images/..."
                      value={card.imgVal}
                      onChange={(e) => {
                        card.setImg(e.target.value);
                        card.setPreview('');
                      }}
                    />
                  </div>
                );
              })}
            </div>
          )}
          {tab === 'banner' && (
            <>
              <div
                style={{
                  border: '1px solid rgba(59, 130, 86, 0.2)',
                  borderRadius: '12px',
                  padding: '0.9rem 1rem',
                  background: '#f7fbf8',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.9rem' }}>3 Main Ad Section Priorities (1 = First, 2 = Second, 3 = Last)</strong>
                  <button
                    type="button"
                    className={`${styles.btn} ${styles.btnPrimary}`}
                    onClick={saveSectionPriorities}
                    disabled={saving}
                  >
                    Save Section Priorities
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                      Section 1 (Checkup / Spotlight)
                    </label>
                    <select aria-label="Priority for checkup ad section" className={styles.select} style={{ width: '100%' }} value={sec1Priority} onChange={(e) => setSec1Priority(e.target.value)}>
                      <option value="1">Priority 1 (First)</option>
                      <option value="2">Priority 2 (Second)</option>
                      <option value="3">Priority 3 (Last)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                      Section 2 (Wellness / Screening)
                    </label>
                    <select aria-label="Priority for wellness ad section" className={styles.select} style={{ width: '100%' }} value={sec2Priority} onChange={(e) => setSec2Priority(e.target.value)}>
                      <option value="1">Priority 1 (First)</option>
                      <option value="2">Priority 2 (Second)</option>
                      <option value="3">Priority 3 (Last)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                      Section 3 (Membership / Family)
                    </label>
                    <select aria-label="Priority for heart care ad section" className={styles.select} style={{ width: '100%' }} value={sec3Priority} onChange={(e) => setSec3Priority(e.target.value)}>
                      <option value="1">Priority 1 (First)</option>
                      <option value="2">Priority 2 (Second)</option>
                      <option value="3">Priority 3 (Last)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                    Target Ad Section (Max 3 cards each)
                  </label>
                  <select aria-label="Ad section placement"
                    className={styles.select}
                    style={{ width: '100%' }}
                    value={sectionSlot}
                    onChange={(e) => setSectionSlot(Number(e.target.value) as 1 | 2 | 3)}
                  >
                    <option value={1}>
                      Section 1 ({cms.banners.filter((b) => (b.sectionSlot || 1) === 1).length}/3 cards)
                    </option>
                    <option value={2}>
                      Section 2 ({cms.banners.filter((b) => b.sectionSlot === 2).length}/3 cards)
                    </option>
                    <option value={3}>
                      Section 3 ({cms.banners.filter((b) => b.sectionSlot === 3).length}/3 cards)
                    </option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
                    Status Badge (kept after • SPONSORED)
                  </label>
                  <input
                    className={styles.input}
                    style={{ width: '100%' }}
                    placeholder="e.g. 58% OFF · LIMITED TIME"
                    value={statusBadge}
                    onChange={(e) => setStatusBadge(e.target.value)}
                  />
                </div>
              </div>

              <input
                className={styles.input}
                placeholder="Main Topic Title *"
=======
      {statusMsg && (
        <div
          className={styles.card}
          style={{
            background: statusMsg.type === 'ok' ? 'var(--primary-green-light)' : '#fef2f2',
            color: statusMsg.type === 'ok' ? 'var(--primary-green-dark)' : '#b91c1c',
            fontWeight: 600,
          }}
        >
          {statusMsg.text}
        </div>
      )}

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Add {tab.toUpperCase()}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {tab === 'banner' && (
            <>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
                Banners 1–5 customize the 4 homepage Big Banner ad placements (1: Spotlight after Doctors, 2 &amp; 5: Partner Cards after Labs, 3: Dark Wellness Campaign after Analytics, 4: Family Care Banner after Reports). Leave image empty to keep the built-in banner artwork.
              </p>
              <input
                className={styles.input}
                placeholder="Ad Headline / Banner Title *"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
<<<<<<< HEAD
              <div>
                <textarea
                  className={styles.textarea}
                  placeholder="Description * (max 148 characters)"
                  maxLength={148}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value.slice(0, 148))}
                  required
                />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right', marginTop: '0.2rem' }}>
                  {subtitle.length}/148
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <input
                  className={styles.input}
                  placeholder="Discounted / Current Price * (e.g. 999)"
                  value={discountedPrice}
                  onChange={(e) => setDiscountedPrice(e.target.value)}
                  required
                />
                <input
                  className={styles.input}
                  placeholder="Actual Price (optional, e.g. 2400)"
                  value={actualPrice}
                  onChange={(e) => setActualPrice(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.75rem' }}>
                <input
                  className={styles.input}
                  placeholder="Tag 1 * (e.g. 70+ Biomarkers)"
                  value={tag1}
                  onChange={(e) => setTag1(e.target.value)}
                  required
                />
                <input
                  className={styles.input}
                  placeholder="Tag 2 (optional, e.g. 30-Min Home Pickup)"
                  value={tag2}
                  onChange={(e) => setTag2(e.target.value)}
                />
                <input
                  className={styles.input}
                  placeholder="Tag 3 (optional, e.g. Free Report Summary)"
                  value={tag3}
                  onChange={(e) => setTag3(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <input
                  className={styles.input}
                  placeholder="Button Name * (e.g. Book Checkup Now)"
                  value={buttonText}
                  onChange={(e) => setButtonText(e.target.value)}
                  required
                />
                <input
                  className={styles.input}
                  placeholder="Small Text beside Button (e.g. NABL & ISO Partner Labs)"
                  value={smallText}
                  onChange={(e) => setSmallText(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <input
                  className={styles.input}
                  placeholder="Image Badge (e.g. 30 Mins Home collection)"
                  value={imageBadge}
                  onChange={(e) => setImageBadge(e.target.value)}
                />
                <select aria-label="Image badge position"
                  className={styles.select}
                  value={imageBadgePos}
                  onChange={(e) => setImageBadgePos(e.target.value as 'top' | 'bottom')}
                >
                  <option value="bottom">Image Badge Position: Bottom</option>
                  <option value="top">Image Badge Position: Top</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--text-muted)' }}>
                    Upload Card Image * (JPG / PNG / WEBP, max 5MB)
=======
              <input
                className={styles.input}
                placeholder="Ad Description / Subtitle"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--text-muted)' }}>
                    Upload Banner Image (JPG / PNG / WEBP, max 5MB)
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
<<<<<<< HEAD
                    aria-label="Upload banner image"
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    accept="image/jpeg,image/png,image/webp"
                    className={styles.input}
                    style={{ width: '100%' }}
                    onChange={(e) => setBannerFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--text-muted)' }}>
<<<<<<< HEAD
                    Or Image URL (optional)
=======
                    Or Banner Image URL (optional)
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  </label>
                  <input
                    className={styles.input}
                    style={{ width: '100%' }}
                    placeholder="e.g. /images/ad-lab-checkup.jpg or https://..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                </div>
              </div>
<<<<<<< HEAD

              <input
                className={styles.input}
                placeholder="Button Link URL (optional, e.g. /labs or /doctors)"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
              />

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={isPriorityCard}
                  onChange={(e) => setIsPriorityCard(e.target.checked)}
                />
                <span>Priority Card (Show this card first in Section {sectionSlot} before auto-sliding)</span>
              </label>
            </>
          )}
          {tab === 'featured-doctor' && (() => {
            const selectedDoc = doctorsList.find((d) => d.id === featuredDoctorId) || null;
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: '560px' }}>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Search and select the doctor to display in the Homepage Specialist Spotlight card (with their photo, specialty, hospital, and priority booking button).
                </p>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Select Featured Doctor
                  </label>
                  <SearchableSelect
                    options={[
                      { value: '', label: 'Default (Auto by Organ System)', searchText: 'default auto' },
                      ...doctorsList.map((d) => ({
                        value: d.id,
                        label: `${d.name} — ${d.specialty} (${d.hospital}, ${d.city})`,
                        searchText: `${d.name} ${d.specialty} ${d.hospital} ${d.city}`,
                      })),
                    ]}
                    value={featuredDoctorId}
                    onChange={(val) => setFeaturedDoctorId(val)}
                    placeholder="Search and select a doctor..."
                    searchPlaceholder="Search doctor by name, specialty, hospital, or city..."
                    emptyText="No doctors match your search."
                  />
                </div>

                {selectedDoc && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.85rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-subtle)',
                    }}
                  >
                    <Image
                      src={selectedDoc.image || '/images/doctor-male.jpg'}
                      alt={selectedDoc.name}
                      width={72}
                      height={72}
                      style={{ borderRadius: '12px', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                        {selectedDoc.name}
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-green-dark)' }}>
                        {selectedDoc.specialty} • {selectedDoc.experienceYears || 0}+ Yrs Exp
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        {[selectedDoc.hospital, selectedDoc.city].filter(Boolean).join(', ')}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
          {tab === 'faq' && (
            <>
              <label className={styles.field}>
                <span>Question</span>
                <input className={styles.input} placeholder="Question" value={question} onChange={(e) => setQuestion(e.target.value)} required />
              </label>
              <label className={styles.field}>
                <span>Answer</span>
                <textarea className={styles.textarea} placeholder="Answer" value={answer} onChange={(e) => setAnswer(e.target.value)} required />
              </label>
=======
              <input
                className={styles.input}
                placeholder="Target Link URL (optional, e.g. /patient/lab-booking or /#doctor-booking)"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
              />
            </>
          )}
          {tab === 'faq' && (
            <>
              <input className={styles.input} placeholder="Question" value={question} onChange={(e) => setQuestion(e.target.value)} required />
              <textarea className={styles.textarea} placeholder="Answer" value={answer} onChange={(e) => setAnswer(e.target.value)} required />
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            </>
          )}
          {tab === 'testimonial' && (
            <>
<<<<<<< HEAD
              <label className={styles.field}>
                <span>Patient name</span>
                <input className={styles.input} placeholder="Patient Name" value={tName} onChange={(e) => setTName(e.target.value)} required />
              </label>
              <label className={styles.field}>
                <span>Role or city</span>
                <input className={styles.input} placeholder="Role / City" value={tRole} onChange={(e) => setTRole(e.target.value)} />
              </label>
              <label className={styles.field}>
                <span>Testimonial quote</span>
                <textarea className={styles.textarea} placeholder="Testimonial Quote" value={tQuote} onChange={(e) => setTQuote(e.target.value)} required />
              </label>
=======
              <input className={styles.input} placeholder="Patient Name" value={tName} onChange={(e) => setTName(e.target.value)} required />
              <input className={styles.input} placeholder="Role / City" value={tRole} onChange={(e) => setTRole(e.target.value)} />
              <textarea className={styles.textarea} placeholder="Testimonial Quote" value={tQuote} onChange={(e) => setTQuote(e.target.value)} required />
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            </>
          )}
          {tab === 'page' && (
            <>
<<<<<<< HEAD
              <label className={styles.field}>
                <span>Page slug</span>
                <input className={styles.input} placeholder="Page Slug (e.g. about-us)" value={pSlug} onChange={(e) => setPSlug(e.target.value)} required />
              </label>
              <label className={styles.field}>
                <span>Page title</span>
                <input className={styles.input} placeholder="Page Title" value={pTitle} onChange={(e) => setPTitle(e.target.value)} required />
              </label>
              <label className={styles.field}>
                <span>Page content</span>
                <textarea className={styles.textarea} placeholder="Page Content" value={pContent} onChange={(e) => setPContent(e.target.value)} required />
              </label>
            </>
          )}
          <div className={styles.btnGroup}>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
              {saving
                ? 'Saving...'
                : tab === 'banner' && editingBannerId
                  ? 'Update Ad Card'
                  : `Save ${tab}`}
            </button>
            {tab === 'banner' && editingBannerId && (
              <button type="button" className={styles.btn} onClick={resetBannerForm}>
                Cancel Edit
              </button>
            )}
=======
              <input className={styles.input} placeholder="Page Slug (e.g. about-us)" value={pSlug} onChange={(e) => setPSlug(e.target.value)} required />
              <input className={styles.input} placeholder="Page Title" value={pTitle} onChange={(e) => setPTitle(e.target.value)} required />
              <textarea className={styles.textarea} placeholder="Page Content" value={pContent} onChange={(e) => setPContent(e.target.value)} required />
            </>
          )}
          <div>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
              {saving ? 'Saving...' : `Save ${tab}`}
            </button>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          </div>
        </form>
      </div>

<<<<<<< HEAD
      {tab !== 'hero' && (
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Existing {tab.toUpperCase()}s</h2>
          {tab === 'banner' &&
            cms.banners.map((b, idx) => (
              <div
                key={b.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '112px minmax(0, 1fr) auto',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.85rem 0',
                  borderBottom: '1px solid var(--border-light)',
                }}
              >
=======
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Existing {tab.toUpperCase()}s</h2>
        {tab === 'banner' &&
          cms.banners.map((b, idx) => (
            <div
              key={b.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.75rem 0',
                borderBottom: '1px solid var(--border-light)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <Image
                  src={safePreviewUrl(b.imageUrl, idx)}
                  alt={b.title}
                  width={112}
<<<<<<< HEAD
                  height={72}
                  style={{
                    width: '112px',
                    height: '72px',
                    objectFit: 'cover',
                    borderRadius: '10px',
                    border: '1px solid var(--border-light)',
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <div>
                    <span className={`${styles.pill} ${styles.pillApproved}`} style={{ marginRight: '0.4rem' }}>
                      Section {b.sectionSlot || 1}
                    </span>
                    {b.isPriority && (
                      <span className={`${styles.pill} ${styles.pillPending}`} style={{ marginRight: '0.4rem' }}>
                        ★ Priority First
                      </span>
                    )}
                    <strong>{b.title}</strong>
                    {b.subtitle ? ` — ${b.subtitle}` : ''}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {b.statusBadge ? `Badge: ${b.statusBadge} • ` : ''}
                    {b.discountedPrice || b.actualPrice ? `Price: ${b.discountedPrice || b.actualPrice} ` : ''}
                    {b.tags?.length ? `• Tags: ${b.tags.join(', ')}` : ''}
                  </div>
                </div>
                <div className={styles.btnGroup} style={{ flexShrink: 0, flexWrap: 'nowrap' }}>
                  <button type="button" className={styles.btn} onClick={() => startEditBanner(b)}>
                    Edit
                  </button>
                  {!b.isPriority && (
                    <button type="button" className={styles.btn} onClick={() => setPriorityCard(b.id)}>
                      Set Priority
                    </button>
                  )}
                  <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('banner', b.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          {tab === 'faq' &&
            cms.faqs.map((f) => (
              <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
                <div><strong>{f.question}</strong><div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{f.answer}</div></div>
                <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('faq', f.id)}>Delete</button>
              </div>
            ))}
          {tab === 'testimonial' &&
            cms.testimonials.map((t) => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
                <div><strong>{t.name}</strong> ({t.role}): “{t.quote}”</div>
                <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('testimonial', t.id)}>Delete</button>
              </div>
            ))}
          {tab === 'page' &&
            cms.pages.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
                <div><strong>{p.title}</strong> (/{p.slug})</div>
                <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('page', p.id)}>Delete</button>
              </div>
            ))}
        </div>
      )}
=======
                  height={64}
                  style={{ objectFit: 'cover', borderRadius: '8px', flexShrink: 0, border: '1px solid var(--border-light)' }}
                />
                <div>
                  <span className={`${styles.pill} ${styles.pillApproved}`} style={{ marginRight: '0.5rem' }}>
                    Ad Slot {idx + 1}
                  </span>
                  <strong>{b.title}</strong>
                  {b.subtitle ? ` — ${b.subtitle}` : ''}
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Image: {b.imageUrl?.trim() || 'Using built-in slot banner artwork'}
                    {b.linkUrl ? ` • Link: ${b.linkUrl}` : ''}
                  </div>
                </div>
              </div>
              <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('banner', b.id)}>Delete</button>
            </div>
          ))}
        {tab === 'faq' &&
          cms.faqs.map((f) => (
            <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <div><strong>{f.question}</strong><div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{f.answer}</div></div>
              <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('faq', f.id)}>Delete</button>
            </div>
          ))}
        {tab === 'testimonial' &&
          cms.testimonials.map((t) => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <div><strong>{t.name}</strong> ({t.role}): “{t.quote}”</div>
              <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('testimonial', t.id)}>Delete</button>
            </div>
          ))}
        {tab === 'page' &&
          cms.pages.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <div><strong>{p.title}</strong> (/{p.slug})</div>
              <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => remove('page', p.id)}>Delete</button>
            </div>
          ))}
      </div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    </div>
  );
}
