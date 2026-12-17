'use client';

<<<<<<< HEAD
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogoutConfirmModal } from '@/views/components/LogoutConfirmModal/LogoutConfirmModal';
import { WorkspaceShell } from '@/views/panel/WorkspaceShell';
=======
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

const COMMON_TOP = [{ href: '/provider', label: 'Dashboard' }];

const DOCTOR_NAV = [
  { href: '/provider/schedule', label: 'My Schedule' },
  { href: '/provider/appointments', label: 'Appointments' },
<<<<<<< HEAD
  { href: '/provider/calendar', label: 'Calendar' },
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  { href: '/provider/patients', label: 'My Patients' },
  { href: '/provider/prescriptions', label: 'Write Prescription' },
];

const LAB_NAV = [
<<<<<<< HEAD
  { href: '/provider/tests', label: 'Diagnostic Tests' },
  { href: '/provider/packages', label: 'Health Packages' },
  { href: '/provider/lab-bookings', label: 'Test Bookings' },
  { href: '/provider/lab-calendar', label: 'Calendar' },
=======
  { href: '/provider/tests', label: 'Tests CRUD' },
  { href: '/provider/packages', label: 'Health Packages' },
  { href: '/provider/lab-bookings', label: 'Test Bookings' },
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  { href: '/provider/home-collection', label: 'Home Collection' },
];

const COMMON_BOTTOM = [
  { href: '/provider/profile', label: 'My Profile' },
  { href: '/provider/notifications', label: 'Notifications' },
  { href: '/provider/earnings', label: 'Earnings' },
  { href: '/provider/reviews', label: 'Reviews' },
  { href: '/provider/password', label: 'Change Password' },
];

function renderProviderIcon(href: string) {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (href) {
    case '/provider':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case '/provider/schedule':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case '/provider/appointments':
    case '/provider/lab-bookings':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
<<<<<<< HEAD
    case '/provider/calendar':
    case '/provider/lab-calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <rect x="7" y="14" width="3" height="3" rx="0.5" />
          <rect x="14" y="14" width="3" height="3" rx="0.5" />
        </svg>
      );
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    case '/provider/patients':
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case '/provider/prescriptions':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case '/provider/tests':
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
        </svg>
      );
    case '/provider/packages':
      return (
        <svg {...props}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case '/provider/home-collection':
      return (
        <svg {...props}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case '/provider/profile':
      return (
        <svg {...props}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case '/provider/notifications':
      return (
        <svg {...props}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case '/provider/earnings':
      return (
        <svg {...props}>
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      );
    case '/provider/reviews':
      return (
        <svg {...props}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
  }
}

export function ProviderShell({
<<<<<<< HEAD
  userName,
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  providerType,
  children,
}: {
  userName: string;
  userEmail: string;
  providerType: 'doctor' | 'lab';
  children: React.ReactNode;
}) {
<<<<<<< HEAD
  const router = useRouter();
=======
  const pathname = usePathname();
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const navItems = [
    ...COMMON_TOP,
    ...(providerType === 'doctor' ? DOCTOR_NAV : LAB_NAV),
    ...COMMON_BOTTOM,
  ];

<<<<<<< HEAD
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } finally {
      setLoggingOut(false);
      setShowLogoutModal(false);
    }
=======
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  return (
    <div className={styles.shell}>
<<<<<<< HEAD
      <WorkspaceShell
        name={providerType === 'doctor' ? 'Doctor workspace' : 'Laboratory workspace'}
        items={navItems}
        renderIcon={renderProviderIcon}
        userName={userName}
        onLogoutClick={() => setShowLogoutModal(true)}
      >
        {children}
      </WorkspaceShell>

      <LogoutConfirmModal
        open={showLogoutModal}
        loading={loggingOut}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />
=======
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.sidebarHeader}>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.2rem 0',
              }}
              title="Go to DoctorSetu Website"
            >
              <Image
                src="/logo.png"
                alt="DoctorSetu"
                width={144}
                height={38}
                style={{ width: 'auto', height: '36px', objectFit: 'contain' }}
              />
            </Link>
          </div>

          <nav className={styles.navList} style={{ marginTop: '0.75rem' }}>
            {navItems.map((item) => {
              const active = (pendingHref ?? pathname) === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    if (pathname !== item.href) setPendingHref(item.href);
                  }}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                >
                  <span>{renderProviderIcon(item.href)}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </button>
      </aside>

      <div className={styles.main}>{children}</div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    </div>
  );
}
