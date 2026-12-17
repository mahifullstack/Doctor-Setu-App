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

const PATIENT_NAV = [
  { href: '/patient', label: 'Dashboard' },
  { href: '/patient/find-doctor', label: 'Find Doctor' },
  { href: '/patient/book', label: 'Book Appointment' },
  { href: '/patient/appointments', label: 'My Appointments' },
<<<<<<< HEAD
  { href: '/patient/find-lab', label: 'Find Lab' },
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  { href: '/patient/lab-booking', label: 'Lab Test Booking' },
  { href: '/patient/reports', label: 'My Reports' },
  { href: '/patient/prescriptions', label: 'Prescriptions' },
  { href: '/patient/payments', label: 'Payment History' },
  { href: '/patient/reviews', label: 'Give Review' },
  { href: '/patient/notifications', label: 'Notifications' },
  { href: '/patient/profile', label: 'My Profile' },
];

function renderPatientIcon(href: string) {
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
    case '/patient':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case '/patient/find-doctor':
<<<<<<< HEAD
    case '/patient/find-lab':
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case '/patient/book':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case '/patient/appointments':
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case '/patient/lab-booking':
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
        </svg>
      );
    case '/patient/reports':
    case '/patient/prescriptions':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case '/patient/payments':
      return (
        <svg {...props}>
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      );
    case '/patient/reviews':
      return (
        <svg {...props}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case '/patient/notifications':
      return (
        <svg {...props}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
  }
}

export function PatientShell({
<<<<<<< HEAD
  userName,
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  children,
}: {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}) {
<<<<<<< HEAD
  const router = useRouter();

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
  const pathname = usePathname();
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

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
        name="Patient portal"
        items={PATIENT_NAV}
        renderIcon={renderPatientIcon}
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
            {PATIENT_NAV.map((item) => {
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
                  <span>{renderPatientIcon(item.href)}</span>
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
