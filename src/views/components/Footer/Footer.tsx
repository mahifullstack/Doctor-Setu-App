'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer className={styles.footerMain} id="contact">
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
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
              <a href="#" className={styles.socialLink} aria-label="Facebook">🌐</a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">🐦</a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">📸</a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div>
            <h3 className={styles.footerHeading}>{t.quickLinksTitle}</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#home">Home</a></li>
              <li><a href="#doctor-booking">Doctor Booking</a></li>
              <li><a href="#lab-booking">Lab & Test Booking</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="tel:18002007388">Emergency Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerHeading}>{t.servicesTitle}</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#doctor-booking">Cardiology</a></li>
              <li><a href="#doctor-booking">Neurology</a></li>
              <li><a href="#doctor-booking">Pediatrics</a></li>
              <li><a href="#doctor-booking">Orthopedics</a></li>
              <li><a href="#doctor-booking">General Medicine</a></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerHeading}>{t.contactTitle}</h3>
            <ul className={styles.footerLinks}>
              <li>📍 Ahmedabad & Gandhinagar, Gujarat</li>
              <li>📞 Helpline: (1800) 200-SETU</li>
              <li>✉️ care@doctorsetu.in</li>
              <li>⏰ 24/7 Telemedicine & Emergency</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; 2026 Doctor Setu. {t.copyright}</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#">{t.terms}</a>
            <a href="#">{t.privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
