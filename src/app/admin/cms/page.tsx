'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '@/views/panel/Panel.module.css';

interface CmsPayload {
  banners: { id: string; title: string; subtitle: string; imageUrl: string; linkUrl: string }[];
  faqs: { id: string; question: string; answer: string }[];
  testimonials: { id: string; name: string; role: string; quote: string; rating: number }[];
  pages: { id: string; slug: string; title: string; content: string }[];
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
  const [tab, setTab] = useState<'banner' | 'faq' | 'testimonial' | 'page'>('banner');
  const [cms, setCms] = useState<CmsPayload>({
    banners: [],
    faqs: [],
    testimonials: [],
    pages: [],
  });

  // Form fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('Patient');
  const [tQuote, setTQuote] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pTitle, setPTitle] = useState('');
  const [pContent, setPContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const load = useCallback(async () => {
    const res = await fetch('/api/admin/cms');
    const json = (await res.json()) as { success: boolean; data: CmsPayload | null };
    if (json.success && json.data) setCms(json.data);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/cms')
      .then((res) => res.json())
      .then((json: { success: boolean; data: CmsPayload | null }) => {
        if (active && json.success && json.data) setCms(json.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      let res: Response;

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
        setStatusMsg({ type: 'err', text: json.error || 'Failed to save CMS entry.' });
        return;
      }

      setTitle('');
      setSubtitle('');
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
      setStatusMsg({ type: 'ok', text: `Saved ${tab} and updated live site.` });
      await load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (kind: string, id: string) => {
    await fetch(`/api/admin/cms?kind=${kind}&id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>CMS Manager</h1>
          <p className={styles.pageSubtitle}>Manage Big Ad Banners, FAQs, Testimonials, and Static Pages.</p>
        </div>
      </div>

      <div className={styles.toolbar}>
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
          </button>
        ))}
      </div>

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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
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
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className={styles.input}
                    style={{ width: '100%' }}
                    onChange={(e) => setBannerFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--text-muted)' }}>
                    Or Banner Image URL (optional)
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
            </>
          )}
          {tab === 'testimonial' && (
            <>
              <input className={styles.input} placeholder="Patient Name" value={tName} onChange={(e) => setTName(e.target.value)} required />
              <input className={styles.input} placeholder="Role / City" value={tRole} onChange={(e) => setTRole(e.target.value)} />
              <textarea className={styles.textarea} placeholder="Testimonial Quote" value={tQuote} onChange={(e) => setTQuote(e.target.value)} required />
            </>
          )}
          {tab === 'page' && (
            <>
              <input className={styles.input} placeholder="Page Slug (e.g. about-us)" value={pSlug} onChange={(e) => setPSlug(e.target.value)} required />
              <input className={styles.input} placeholder="Page Title" value={pTitle} onChange={(e) => setPTitle(e.target.value)} required />
              <textarea className={styles.textarea} placeholder="Page Content" value={pContent} onChange={(e) => setPContent(e.target.value)} required />
            </>
          )}
          <div>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
              {saving ? 'Saving...' : `Save ${tab}`}
            </button>
          </div>
        </form>
      </div>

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
                <Image
                  src={safePreviewUrl(b.imageUrl, idx)}
                  alt={b.title}
                  width={112}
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
    </div>
  );
}
