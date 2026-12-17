'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/models/language';
import styles from './Navbar.module.css';

interface NavbarProps {
  onOpenBookingModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal }) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState<{ role: 'admin' | 'provider' | 'patient'; name: string } | null>(null);
  const { language, toggleLanguage } = useLanguage();

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { success?: boolean; data?: { user?: { role: 'admin' | 'provider' | 'patient'; name: string } } } | null) => {
        if (json?.success && json.data?.user) {
          setAuthUser(json.data.user);
        }
      })
      .catch(() => {});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const panelHref =
    authUser?.role === 'admin'
      ? '/admin'
      : authUser?.role === 'provider'
      ? '/provider'
      : '/patient';

  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/provider') ||
    pathname.startsWith('/patient') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/register')
  ) {
    return null;
  }

  return (
    <div className={styles.headerWrapper}>
      <header
        onKeyDown={(event) => {
          if (event.key === 'Escape' && mobileMenuOpen) {
            setMobileMenuOpen(false);
            menuToggle.current?.focus();
          }
        }}
        className={`${styles.pillNav} ${scrolled ? styles.scrolled : ''}`}>
        {/* Brand Logo */}
        <Link href="/" className={styles.brandLogo} aria-label="Doctor Setu Home">
          <Image
            src="/logo.png"
            alt="DoctorSetu - Book • Consult • Care"
            width={160}
            height={44}
            priority
            className={styles.brandLogoImg}
          />
        </Link>

        {/* Center Nav Links */}
        <nav id="public-navigation" aria-label="Main navigation" className={`${styles.navLinksList} ${mobileMenuOpen ? styles.open : ''}`}>
          <Link
            href="/#home"
<<<<<<< HEAD
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`${styles.navLinkItem} ${pathname === '/' ? styles.active : ''}`}
=======
            className={`${styles.navLinkItem} ${styles.active}`}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.home}
          </Link>
          <Link
<<<<<<< HEAD
            href="/doctors"
            aria-current={pathname === '/doctors' ? 'page' : undefined}
            className={`${styles.navLinkItem} ${pathname.startsWith('/doctors') ? styles.active : ''}`}
=======
            href="/#doctor-booking"
            className={styles.navLinkItem}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.doctorBooking}
          </Link>
          <Link
<<<<<<< HEAD
            href="/labs"
            aria-current={pathname === '/labs' ? 'page' : undefined}
            className={`${styles.navLinkItem} ${pathname.startsWith('/labs') ? styles.active : ''}`}
=======
            href="/#lab-booking"
            className={styles.navLinkItem}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.labBooking}
          </Link>
          {onOpenBookingModal ? (
            <button
              type="button"
              className={styles.navLinkItem}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
            >
              {t.bookAppointment}
            </button>
          ) : (
            <Link
<<<<<<< HEAD
              href={authUser?.role === 'patient' ? '/patient/book' : '/#doctor-booking'}
=======
              href="/#doctor-booking"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              className={styles.navLinkItem}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.bookAppointment}
            </Link>
          )}
          <Link
<<<<<<< HEAD
            href={authUser ? panelHref : '/login'}
=======
            href="/login"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            className={styles.navLinkItem}
            data-mobile-account=""
            onClick={() => setMobileMenuOpen(false)}
          >
            {authUser ? 'Dashboard' : t.loginSignUp}
          </Link>
        </nav>

        {/* Right Section: Login / Dashboard, Language Toggle, and Booking CTA */}
        <div className={styles.navRightActions}>
<<<<<<< HEAD
          <Link href={authUser ? panelHref : '/login'} className={styles.loginBtn}>
            {authUser ? 'Dashboard' : t.loginSignUp}
=======
          <Link href="/login" className={styles.loginBtn}>
            {t.loginSignUp}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          </Link>

          {/* Multilingual Switcher (EN | HI | GU) */}
          <button
            type="button"
            className={styles.langToggleBtn}
            onClick={toggleLanguage}
            data-no-translate="true"
            title="Switch Language / भाषा बदलें / ભાષા બદલો"
            aria-label="Toggle language between English, Hindi and Gujarati"
          >
            <span>🌐</span>
            <span>
              {language === 'en' ? 'हिंदी' : language === 'hi' ? 'ગુજરાતી' : 'English'}
            </span>
          </button>

          {/* Primary Action Button */}
          {onOpenBookingModal ? (
            <button
              type="button"
              className={`btn-pill ${styles.navCtaBtn}`}
              onClick={onOpenBookingModal}
            >
              <span>{t.bookAppointment}</span>
              <span>→</span>
            </button>
          ) : (
<<<<<<< HEAD
            <Link
              href={authUser?.role === 'patient' ? '/patient/book' : '/#doctor-booking'}
              className={`btn-pill ${styles.navCtaBtn}`}
            >
=======
            <Link href="/#doctor-booking" className={`btn-pill ${styles.navCtaBtn}`}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              <span>{t.bookAppointment}</span>
              <span>→</span>
            </Link>
          )}

          {/* Mobile hamburger button */}
          <button
            type="button"
            className={styles.mobileToggleBtn}
            ref={menuToggle}
            aria-expanded={mobileMenuOpen}
            aria-controls="public-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Navigation"
          >
            ☰
          </button>
        </div>
      </header>
    </div>
  );
};
