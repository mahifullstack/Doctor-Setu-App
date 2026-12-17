'use client';

import { useEffect, useState } from 'react';
import styles from './DashboardGreeting.module.css';

export type DashboardRole = 'patient' | 'doctor' | 'lab';

interface DashboardGreetingProps {
  role: DashboardRole;
  userName?: string;
}

function getTimeOfDayGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDoctorName(name: string): string {
  const cleaned = name.replace(/^dr\.?\s+/i, '').trim();
  return cleaned || name;
}

function buildGreetings(role: DashboardRole, rawName: string): string[] {
  const name = rawName.trim() || (role === 'patient' ? 'there' : role === 'doctor' ? 'Doctor' : 'Partner');
  const timeGreeting = getTimeOfDayGreeting();

  if (role === 'patient') {
    return [
      `Hey ${name}, welcome back!`,
      `How is your health today, ${name}?`,
      `${timeGreeting}, ${name}! Wishing you great health.`,
      `Hello ${name}, ready to take care of your health?`,
      `Nice to see you, ${name}! Stay healthy and active.`,
      `Welcome, ${name}! Your health journey is in safe hands.`,
    ];
  }

  if (role === 'doctor') {
    const docName = formatDoctorName(name);
    return [
      `Hey Dr. ${docName}, welcome back!`,
      `${timeGreeting}, Dr. ${docName}! Ready for today's consultations?`,
      `Hello Dr. ${docName}, thank you for caring for your patients!`,
      `Welcome back, Dr. ${docName}! Have a wonderful clinic day.`,
      `Hey Dr. ${docName}, your patients are looking forward to seeing you.`,
      `${timeGreeting}, Dr. ${docName}! Wishing you a smooth day ahead.`,
    ];
  }

  return [
    `Hey ${name}, welcome back!`,
    `${timeGreeting}, ${name}! Ready for today's diagnostic bookings?`,
    `Hello ${name}, delivering accurate reports with care!`,
    `Welcome back, ${name}! Let's make diagnostics seamless today.`,
    `Hey ${name}, hope your lab operations are running smoothly!`,
    `${timeGreeting}, ${name}! Thank you for powering trusted diagnostics.`,
  ];
}

function pickRandomIndex(length: number, storageKey: string): number {
  if (length <= 1) return 0;
  let prev = -1;
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (raw !== null) prev = Number(raw);
  } catch {
    // ignore storage errors
  }

  let idx = Math.floor(Math.random() * length);
  if (idx === prev) {
    idx = (idx + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }

  try {
    sessionStorage.setItem(storageKey, String(idx));
  } catch {
    // ignore storage errors
  }
  return idx;
}

export function DashboardGreeting({ role, userName }: DashboardGreetingProps) {
  const [greeting, setGreeting] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const applyGreeting = (resolvedName: string) => {
      if (!active) return;
      const options = buildGreetings(role, resolvedName);
      const idx = pickRandomIndex(options.length, `docsetu_greeting_${role}`);
      setGreeting(options[idx]);
    };

    if (userName && userName.trim()) {
      applyGreeting(userName);
      return () => {
        active = false;
      };
    }

    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((json: { success?: boolean; data?: { user?: { name?: string } } }) => {
        const name = json.success && json.data?.user?.name ? json.data.user.name : '';
        applyGreeting(name);
      })
      .catch(() => {
        applyGreeting('');
      });

    return () => {
      active = false;
    };
  }, [role, userName]);

  if (!greeting) return null;

  return (
    <div className={styles.greetingBanner} role="status" aria-live="polite">
      <span className={styles.greetingIcon} aria-hidden="true">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
          <line x1="9" y1="22" x2="15" y2="22" />
        </svg>
      </span>
      <span className={styles.greetingText}>{greeting}</span>
    </div>
  );
}
