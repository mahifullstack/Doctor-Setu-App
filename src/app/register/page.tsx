'use client';

import { FormEvent, Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from '@/views/auth/Auth.module.css';

function PatientRegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register/patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, mobile, password }),
      });

      const json = (await res.json()) as {
        success: boolean;
        error: string | null;
      };

      if (!json.success) {
        setError(json.error || 'Registration failed');
        setLoading(false);
        return;
      }

      router.push(redirectTarget || '/patient');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
      <div className={styles.splitShell}>
        <div className={styles.brandPane}>
          <div className={styles.brandTop}>
            <Link href="/" className={styles.backPill}>
              ← Back to Website
            </Link>
            <div className={styles.logoBox}>
              <Image src="/logo.png" alt="Doctor Setu" width={140} height={38} />
            </div>
            <div>
              <h2 className={styles.brandHeading}>Your Health Locker & Instant Bookings.</h2>
              <p className={styles.brandSub} style={{ marginTop: '0.5rem' }}>
                Join thousands of patients managing doctor visits and lab reports effortlessly.
              </p>
            </div>
          </div>

          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Book Verified Specialists in 30s</span>
            </div>
            <div className={styles.featureItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span>30-Min Home Lab Sample Pickup</span>
            </div>
            <div className={styles.featureItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <span>Anytime Access to Prescriptions</span>
            </div>
          </div>
        </div>

        <div className={styles.formPane}>
          <span className={styles.badge} style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            <span>Patient Registration</span>
          </span>
          <h1 className={styles.title}>Create Your Account</h1>
          <p className={styles.subtitle}>
            Sign up in seconds to book doctors and diagnostic tests.
          </p>

<<<<<<< HEAD
          {error && <div className={styles.errorBox} role="alert">{error}</div>}
=======
          {error && <div className={styles.errorBox}>{error}</div>}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.gridTwo}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Full Name
                </label>
                <input
<<<<<<< HEAD
                  id="name" autoComplete="name"
=======
                  id="name"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type="text"
                  required
                  className={styles.input}
                  placeholder="Aarav Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="mobile">
                  Mobile Number
                </label>
                <input
<<<<<<< HEAD
                  id="mobile" autoComplete="tel"
=======
                  id="mobile"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  pattern="[0-9]{10}"
                  className={styles.input}
                  placeholder="10-digit number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                Email Address
              </label>
              <input
<<<<<<< HEAD
                id="email" autoComplete="email"
=======
                id="email"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                type="email"
                required
                className={styles.input}
                placeholder="aarav@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Password (min 6 characters)
              </label>
              <div className={styles.inputWrap}>
                <input
<<<<<<< HEAD
                  id="password" autoComplete="new-password"
=======
                  id="password"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type={showPwd ? 'text' : 'password'}
                  required
                  minLength={6}
                  className={styles.input}
                  style={{ paddingRight: '4.2rem' }}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className={styles.pwdToggle}
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  title={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Creating Account...' : 'Register as Patient →'}
            </button>
          </form>

          <div className={styles.footerLinks}>
            <span>
              Already have an account?{' '}
              <Link href="/login" className={styles.link}>
                Sign In
              </Link>
            </span>
            <span>
              Are you a Doctor or Lab?{' '}
              <Link href="/register/provider" className={styles.link}>
                Register as Provider
              </Link>
            </span>
          </div>
        </div>
      </div>
  );
}

export default function PatientRegisterPage() {
  return (
<<<<<<< HEAD
    <main id="main-content" tabIndex={-1} className={styles.authWrapper}>
=======
    <main className={styles.authWrapper}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <Suspense fallback={<div className={styles.authCard}>Loading...</div>}>
        <PatientRegisterForm />
      </Suspense>
    </main>
  );
}
