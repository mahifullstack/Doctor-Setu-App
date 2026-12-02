'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface CmsPayload {
  banners: { id: string; title: string; subtitle: string; imageUrl: string }[];
  faqs: { id: string; question: string; answer: string }[];
  testimonials: { id: string; name: string; role: string; quote: string; rating: number }[];
  pages: { id: string; slug: string; title: string; content: string }[];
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
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('Patient');
  const [tQuote, setTQuote] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pTitle, setPTitle] = useState('');
  const [pContent, setPContent] = useState('');

  const load = async () => {
    const res = await fetch('/api/admin/cms');
    const json = (await res.json()) as { success: boolean; data: CmsPayload | null };
    if (json.success && json.data) setCms(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    let payload: Record<string, unknown> = {};
    if (tab === 'banner') {
      payload = { kind: 'banner', title, subtitle };
    } else if (tab === 'faq') {
      payload = { kind: 'faq', question, answer };
    } else if (tab === 'testimonial') {
      payload = { kind: 'testimonial', name: tName, role: tRole, quote: tQuote, rating: 5 };
    } else {
      payload = { kind: 'page', slug: pSlug, title: pTitle, content: pContent };
    }

    await fetch('/api/admin/cms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setTitle('');
    setSubtitle('');
    setQuestion('');
    setAnswer('');
    setTName('');
    setTQuote('');
    setPSlug('');
    setPTitle('');
    setPContent('');
    load();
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
          <p className={styles.pageSubtitle}>Manage Banners, FAQs, Testimonials, and Static Pages.</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        {(['banner', 'faq', 'testimonial', 'page'] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`${styles.btn} ${tab === t ? styles.btnPrimary : ''}`}
            onClick={() => setTab(t)}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Add {tab.toUpperCase()}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {tab === 'banner' && (
            <>
              <input className={styles.input} placeholder="Banner Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
              <input className={styles.input} placeholder="Subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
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
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
              Save {tab}
            </button>
          </div>
        </form>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Existing {tab.toUpperCase()}s</h2>
        {tab === 'banner' &&
          cms.banners.map((b) => (
            <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <div><strong>{b.title}</strong> — {b.subtitle}</div>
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

