'use client';

import { FormEvent, Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from '@/views/auth/Auth.module.css';

interface LoginResponseData {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'provider' | 'patient';
    providerType?: 'doctor' | 'lab' | null;
  };
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const json = (await res.json()) as {
        success: boolean;
        data: LoginResponseData | null;
        error: string | null;
      };

      if (!json.success || !json.data) {
        setError(json.error || 'Login failed. Please check your credentials.');
        setLoading(false);
        return;
      }

      const role = json.data.user.role;
      const defaultPath =
        role === 'admin' ? '/admin' : role === 'provider' ? '/provider' : '/patient';

      router.push(redirectTarget || defaultPath);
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
            <h2 className={styles.brandHeading}>Trusted Care, Connected Seamlessly.</h2>
            <p className={styles.brandSub} style={{ marginTop: '0.5rem' }}>
              One unified portal for Patients, Verified Doctors, Diagnostic Labs, and Administrators.
            </p>
          </div>
        </div>

        <div className={styles.featureList}>
          <div className={styles.featureItem}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span>Admin-Verified Doctors &amp; NABL Labs</span>
          </div>
          <div className={styles.featureItem}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Real-Time Slot Booking &amp; Zero Wait</span>
          </div>
          <div className={styles.featureItem}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span>Digital Prescriptions &amp; PDF Reports</span>
          </div>
        </div>
      </div>

      <div className={styles.formPane}>
        <span className={styles.badge} style={{ alignSelf: 'flex-start', marginBottom: '0.85rem' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>Secure Portal Sign In</span>
        </span>
        <h1 className={styles.title}>Welcome Back</h1>
        <p className={styles.subtitle}>
          Enter your credentials to access your dashboard.
        </p>

<<<<<<< HEAD
        {error && <div className={styles.errorBox} role="alert">{error}</div>}
=======
        {error && <div className={styles.errorBox}>{error}</div>}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

        <form className={styles.form} onSubmit={handleSubmit}>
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
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <div className={styles.inputWrap}>
              <input
<<<<<<< HEAD
                id="password" autoComplete="current-password"
=======
                id="password"
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                type={showPwd ? 'text' : 'password'}
                required
                className={styles.input}
                style={{ paddingRight: '4.2rem' }}
                placeholder="Enter your password"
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
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div style={{ marginTop: '1.35rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textAlign: 'center' }}>
            Don&apos;t have an account yet?
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            <Link
              href="/register"
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: '11px',
                border: '1.5px solid var(--border-subtle)',
                background: '#f8fbf9',
                color: 'var(--primary-green-dark)',
                fontWeight: 700,
                fontSize: '0.82rem',
                textAlign: 'center',
                textDecoration: 'none',
              }}
            >
              Patient Sign Up
            </Link>
            <Link
              href="/register/provider"
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: '11px',
                border: '1.5px solid var(--border-subtle)',
                background: '#f8fbf9',
                color: 'var(--primary-green-dark)',
                fontWeight: 700,
                fontSize: '0.82rem',
                textAlign: 'center',
                textDecoration: 'none',
              }}
            >
              Doctor / Lab Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
<<<<<<< HEAD
    <main id="main-content" tabIndex={-1} className={styles.authWrapper}>
=======
    <main className={styles.authWrapper}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <Suspense fallback={<div className={styles.authCard}>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
