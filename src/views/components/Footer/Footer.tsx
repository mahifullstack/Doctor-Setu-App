'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import type { SiteSettingsMap } from '@/lib/home-data';
import { ScrollReveal } from '@/views/home/ScrollReveal/ScrollReveal';
import styles from './Footer.module.css';

interface FooterProps {
  settings?: SiteSettingsMap;
  departments?: { name: string; slug: string }[];
}

export const Footer: React.FC<FooterProps> = ({ settings, departments = [] }) => {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = translations[language].footer;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/provider') ||
    pathname.startsWith('/patient') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/register')
  ) {
    return null;
  }
  const serviceLinks =
    departments.length > 0
      ? departments.slice(0, 5)
      : [
          { name: 'Cardiology', slug: 'cardiology' },
          { name: 'Neurology', slug: 'neurology' },
          { name: 'Pediatrics', slug: 'pediatrics' },
          { name: 'Orthopedics', slug: 'orthopedics' },
          { name: 'General Medicine', slug: 'general' },
        ];

  return (
    <footer className={styles.footerMain} id="contact">
      <div className="container">
        <div className={styles.footerGrid}>
          <ScrollReveal variant="up" delayMs={0} className={styles.footerBrand}>
            <Link href="/" className={styles.brandLogo} aria-label="Doctor Setu Home">
              <div className={styles.footerLogoBadge}>
                <Image
                  src="/logo.png"
                  alt="DoctorSetu Logo"
                  width={150}
                  height={42}
                  className={styles.footerLogoImg}
                />
              </div>
            </Link>
            <p className={styles.footerDesc}>{t.desc}</p>
            <div className={styles.footerSocials}>
              <Link href="/" className={styles.socialLink} aria-label="Doctor Setu Website" title="Doctor Setu Home">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </Link>
              <a
                href="https://x.com/doctorsetu"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Doctor Setu on X (Twitter)"
                title="Follow on X"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/doctorsetu"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Doctor Setu on Instagram"
                title="Follow on Instagram"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/doctorsetu"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Doctor Setu on LinkedIn"
                title="Connect on LinkedIn"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delayMs={80}>
            <h3 className={styles.footerHeading}>{t.quickLinksTitle}</h3>
            <ul className={styles.footerLinks}>
              <li><Link href="/#home">Home</Link></li>
              <li><Link href="/#doctor-booking">Doctor Booking</Link></li>
              <li><Link href="/#lab-booking">Lab &amp; Test Booking</Link></li>
              <li><Link href="/#how-it-works">How It Works</Link></li>
              <li><a href="tel:18002007388">Emergency Support</a></li>
            </ul>
          </ScrollReveal>

          <ScrollReveal variant="up" delayMs={160}>
            <h3 className={styles.footerHeading}>{t.servicesTitle}</h3>
            <ul className={styles.footerLinks}>
              {serviceLinks.map((dept) => (
                <li key={dept.slug}>
                  <Link href="/#doctor-booking">{dept.name}</Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal variant="up" delayMs={240}>
            <h3 className={styles.footerHeading}>{t.contactTitle}</h3>
            <ul className={styles.footerContactList}>
              <li className={styles.footerContactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon} aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    settings?.contactAddress || 'Ahmedabad & Gandhinagar, Gujarat'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {settings?.contactAddress || 'Ahmedabad & Gandhinagar, Gujarat'}
                </a>
              </li>
              <li className={styles.footerContactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon} aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:18002007388" style={{ color: 'inherit' }}>
                  Helpline: {settings?.contactPhone || '(1800) 200-SETU'}
                </a>
              </li>
              <li className={styles.footerContactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon} aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${settings?.contactEmail || 'care@doctorsetu.in'}`} style={{ color: 'inherit' }}>
                  {settings?.contactEmail || 'care@doctorsetu.in'}
                </a>
              </li>
              <li className={styles.footerContactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon} aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <Link href="/#doctor-booking">
                  {settings?.contactHours || '24/7 Telemedicine & Emergency'}
                </Link>
              </li>
            </ul>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="fade" delayMs={280} className={styles.footerBottom}>
          <p>&copy; 2026 Doctor Setu. {t.copyright}</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href={`mailto:${settings?.contactEmail || 'care@doctorsetu.in'}?subject=Terms%20of%20Service`}>{t.terms}</a>
            <a href={`mailto:${settings?.contactEmail || 'care@doctorsetu.in'}?subject=Privacy%20Policy`}>{t.privacy}</a>
          </div>
        </ScrollReveal>
      </div>

      {showTop && (
        <button
          type="button"
          className={styles.backToTopBtn}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </footer>
  );
};
