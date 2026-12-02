'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lab } from '@/models';
import styles from '../BookingModal/BookingModal.module.css';

interface LabBookingModalProps {
  lab: Lab | null;
  onClose: () => void;
}

interface LabTestOption {
  id: string;
  name: string;
  price: number;
  sampleType: string;
  reportTime: string;
}

interface LabApiEntry {
  id: string;
  name: string;
  tests: LabTestOption[];
}

export const LabBookingModal: React.FC<LabBookingModalProps> = ({ lab, onClose }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [patientName, setPatientName] = useState('');
  const [patientMobile, setPatientMobile] = useState('');
  const [tests, setTests] = useState<LabTestOption[]>([]);
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [collectionType, setCollectionType] = useState<'home' | 'visit'>('home');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!lab) return;
    let active = true;
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    setSelectedTestIds([]);

    Promise.all([
      fetch('/api/auth/me').then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`/api/public/lab-bookings?labId=${encodeURIComponent(lab.id)}`),
    ])
      .then(async ([meJson, res]) => {
        if (!active) return;
        const me = (meJson as { success?: boolean; data?: { user?: { name?: string; mobile?: string; role?: string } } } | null)?.data?.user;
        if (me && me.role === 'patient') {
          setIsLoggedIn(true);
          setPatientName((prev) => prev || me.name || '');
          setPatientMobile((prev) => prev || me.mobile || '');
        } else {
          setIsLoggedIn(false);
        }
        const json = (await res.json()) as {
          success: boolean;
          data: { tests?: LabTestOption[] } | null;
        };
        const list = json.data?.tests || [];
        setTests(list);
        if (list.length > 0) setSelectedTestIds([list[0].id]);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [lab]);

  if (!lab) return null;

  const toggleTest = (id: string) => {
    setSelectedTestIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedTests = tests.filter((t) => selectedTestIds.includes(t.id));
  const totalAmount = selectedTests.reduce((sum, t) => sum + t.price, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTestIds.length === 0) {
      setErrorMsg('Please select at least one diagnostic test.');
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/public/lab-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          labId: lab.id,
          testIds: selectedTestIds,
          date,
          collectionType,
          address,
          patientName,
          patientMobile,
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data: { bookingId: string; totalAmount: number } | null;
        error: string | null;
      };
      if (!json.success || !json.data) {
        setErrorMsg(json.error || 'Could not book lab test.');
        setSubmitting(false);
        return;
      }
      const testNames = selectedTests.map((t) => t.name).join(', ');
      setSuccessMsg(
        `Lab test booked at ${lab.name}! Tests: ${testNames} • Date: ${date} • Booking ID: ${json.data.bookingId} (Total: ₹${json.data.totalAmount})`
      );
      setSubmitting(false);
    } catch {
      setErrorMsg('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className={styles.modalHeaderBanner}>
          <span className={styles.modalEyebrow}>NABL Certified Diagnostic Booking</span>
          <h3 className={styles.modalTitle}>Book Lab Test</h3>
          <div className={styles.doctorSummaryCard}>
            <div className={styles.doctorAvatarBadge} aria-hidden="true">
              {lab.name.slice(0, 2).toUpperCase()}
            </div>
            <div className={styles.doctorSummaryInfo}>
              <span className={styles.doctorSummaryName}>{lab.name}</span>
              <span className={styles.doctorSummarySpec}>{lab.accreditation}</span>
            </div>
            <div className={styles.doctorFeeBadge}>
              <span className={styles.doctorFeeLabel}>From</span>
              <span className={styles.doctorFeeValue}>₹{lab.startingPrice}</span>
            </div>
          </div>
        </div>

        <div className={styles.modalBody}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '1.75rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Loading lab tests...
            </div>
          ) : !isLoggedIn ? (
            <div style={{ textAlign: 'center', padding: '0.75rem 0.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'var(--primary-green-light)',
                  border: '1px solid var(--border-green)',
                  color: 'var(--primary-green-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-hidden="true"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                </svg>
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem' }}>
                  Sign In to Book Lab Test
                </h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                  Please sign in or create a Patient account to schedule your test at {lab.name} and receive digital reports.
                </p>
              </div>
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.35rem' }}>
                <Link href="/login?redirect=/" className={styles.modalSubmitBtn} style={{ textDecoration: 'none', marginTop: 0 }}>
                  Sign In to Continue →
                </Link>
                <Link
                  href="/register?redirect=/"
                  style={{
                    width: '100%',
                    padding: '0.78rem 1.2rem',
                    borderRadius: '12px',
                    border: '1.5px solid #e2ece6',
                    background: '#fafcfb',
                    color: 'var(--primary-green-dark)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    textAlign: 'center',
                  }}
                >
                  New Patient? Create Account
                </Link>
              </div>
            </div>
          ) : successMsg ? (
            <div className={styles.successWrap}>
              <div className={styles.successAlert}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.successIcon} aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>{successMsg}</span>
              </div>
              <button type="button" className={styles.modalSuccessCloseBtn} onClick={onClose}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.bookingForm}>
              {errorMsg && <div className={styles.errorAlert}>{errorMsg}</div>}

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    className={styles.formInput}
                    placeholder="e.g. Aarav Patel"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Mobile Number *</label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    pattern="[0-9]{10}"
                    className={styles.formInput}
                    placeholder="10-digit mobile"
                    value={patientMobile}
                    onChange={(e) => setPatientMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <label className={styles.formLabel}>Select Diagnostic Tests *</label>
                  {selectedTests.length > 0 && (
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary-green-dark)' }}>
                      {selectedTests.length} selected • ₹{totalAmount}
                    </span>
                  )}
                </div>
                {tests.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    No tests configured for this lab yet.
                  </p>
                ) : (
                  <div className={styles.hiddenScrollList}>
                    {tests.map((t) => (
                      <label
                        key={t.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '0.45rem 0.7rem',
                          borderRadius: '10px',
                          border: selectedTestIds.includes(t.id)
                            ? '1.5px solid var(--primary-green)'
                            : '1.5px solid #e2ece6',
                          background: selectedTestIds.includes(t.id) ? 'var(--primary-green-light)' : '#ffffff',
                          cursor: 'pointer',
                          fontSize: '0.84rem',
                          gap: '0.5rem',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <input
                            type="checkbox"
                            style={{ marginTop: '0.2rem' }}
                            checked={selectedTestIds.includes(t.id)}
                            onChange={() => toggleTest(t.id)}
                          />
                          <span>
                            <span style={{ display: 'block', fontWeight: 600, color: 'var(--text-main)' }}>
                              {t.name}
                            </span>
                            {(t.sampleType || t.reportTime) && (
                              <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                {[t.sampleType && `Sample: ${t.sampleType}`, t.reportTime && `Report: ${t.reportTime}`]
                                  .filter(Boolean)
                                  .join(' • ')}
                              </span>
                            )}
                          </span>
                        </span>
                        <strong style={{ color: 'var(--primary-green-dark)', flexShrink: 0 }}>₹{t.price}</strong>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Preferred Date *</label>
                  <input
                    type="date"
                    required
                    className={styles.formInput}
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Collection Type *</label>
                  <select
                    className={styles.formSelect}
                    value={collectionType}
                    onChange={(e) => setCollectionType(e.target.value as 'home' | 'visit')}
                  >
                    <option value="home">Home Sample Pickup</option>
                    <option value="visit">Lab Visit</option>
                  </select>
                </div>
              </div>

              {collectionType === 'home' && (
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Pickup Address *</label>
                  <input
                    type="text"
                    required
                    className={styles.formInput}
                    placeholder="House / Flat No, Society, Area, City"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              )}

              <button type="submit" className={styles.modalSubmitBtn} disabled={submitting || tests.length === 0}>
                <span>
                  {submitting
                    ? 'Booking...'
                    : `Confirm Lab Booking${totalAmount > 0 ? ` (₹${totalAmount})` : ''} →`}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

