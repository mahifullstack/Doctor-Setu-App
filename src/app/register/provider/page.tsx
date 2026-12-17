'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '@/views/auth/Auth.module.css';

interface DepartmentOption {
  id: string;
  name: string;
  icon: string;
}

interface DocRow {
  docType: string;
  file: File | null;
}

export default function ProviderRegisterPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [providerType, setProviderType] = useState<'doctor' | 'lab'>('doctor');
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);

  // Common user fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  // Doctor fields
  const [departmentId, setDepartmentId] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('5');
  const [regNo, setRegNo] = useState('');
  const [regCouncil, setRegCouncil] = useState('');
  const [fees, setFees] = useState('500');
  const [consultType, setConsultType] = useState<'online' | 'offline' | 'both'>('both');
  const [clinicName, setClinicName] = useState('');
  const [languages, setLanguages] = useState('English, Hindi');
  const [symptomTags, setSymptomTags] = useState('');
  const [bio, setBio] = useState('');

  // Lab fields
  const [labName, setLabName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [nablNo, setNablNo] = useState('');
  const [homeCollection, setHomeCollection] = useState('true');
  const [opensAt, setOpensAt] = useState('07:00 AM');
  const [closesAt, setClosesAt] = useState('09:00 PM');
  const [about, setAbout] = useState('');

  // Shared location fields
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');

  // Documents & Public Photo
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [docs, setDocs] = useState<DocRow[]>([
    { docType: 'Registration / License Certificate', file: null },
  ]);

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/departments')
      .then((res) => res.json())
      .then((json: { success: boolean; data: DepartmentOption[] | null }) => {
        if (json.success && json.data && json.data.length > 0) {
          setDepartments(json.data);
          setDepartmentId(json.data[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const addDocRow = () => {
    setDocs((prev) => [...prev, { docType: 'ID Proof', file: null }]);
  };

  const removeDocRow = (index: number) => {
    setDocs((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const validDocs = docs.filter((d) => d.file !== null);
    if (validDocs.length === 0) {
      setError('Please attach at least one verification document (PDF, JPG, or PNG).');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('type', providerType);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('mobile', mobile);
      formData.append('password', password);
      formData.append('address', address);
      formData.append('city', city);
      formData.append('state', stateName);
      formData.append('pincode', pincode);

      if (providerType === 'doctor') {
        formData.append('departmentId', departmentId);
        formData.append('qualification', qualification);
        formData.append('experience', experience);
        formData.append('regNo', regNo);
        formData.append('regCouncil', regCouncil);
        formData.append('fees', fees);
        formData.append('consultType', consultType);
        formData.append('clinicName', clinicName);
        formData.append('languages', languages);
        formData.append('symptomTags', symptomTags);
        formData.append('bio', bio);
      } else {
        formData.append('labName', labName);
        formData.append('contactPerson', contactPerson);
        formData.append('licenseNo', licenseNo);
        formData.append('nablNo', nablNo);
        formData.append('homeCollection', homeCollection);
        formData.append('opensAt', opensAt);
        formData.append('closesAt', closesAt);
        formData.append('about', about);
      }

      for (const doc of validDocs) {
        if (doc.file) {
          formData.append('documents', doc.file);
          formData.append('docTypes', doc.docType);
        }
      }
      if (photoFile) {
        formData.append('photo', photoFile);
      }

      const res = await fetch('/api/auth/register/provider', {
        method: 'POST',
        body: formData,
      });

      const json = (await res.json()) as {
        success: boolean;
        data: { message: string } | null;
        error: string | null;
      };

      if (!json.success) {
        setError(json.error || 'Provider registration failed.');
        setLoading(false);
        return;
      }

      setSuccessMsg(
        json.data?.message ||
          'Application submitted! Your account is pending Super Admin verification.'
      );
      setLoading(false);
    } catch {
      setError('Network error while submitting application.');
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    setError('');
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }
    setStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : prev));
  };

  const handlePrevStep = () => {
    setError('');
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : prev));
  };

  const wizardSteps = [
    { num: 1 as const, label: 'Account' },
    { num: 2 as const, label: providerType === 'doctor' ? 'Practice Info' : 'Lab Info' },
    { num: 3 as const, label: 'Location' },
    { num: 4 as const, label: 'Documents' },
  ];

  return (
<<<<<<< HEAD
    <main id="main-content" tabIndex={-1} className={styles.authWrapper}>
=======
    <main className={styles.authWrapper}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={`${styles.authCard} ${styles.authCardWide}`}>
        <div className={styles.wideHeroBanner}>
          <div className={styles.wideBrandRow}>
            <div className={styles.logoBox} style={{ border: '1px solid var(--border-subtle)', boxShadow: '0 4px 12px rgba(22, 41, 30, 0.05)' }}>
              <Image src="/logo.png" alt="Doctor Setu" width={120} height={32} />
            </div>
            <div>
              <h1 className={styles.wideBannerTitle}>Join Doctor Setu Network</h1>
              <p className={styles.wideBannerSub}>
                Register as a Doctor or Diagnostic Laboratory. Verified by our Admin team.
              </p>
            </div>
          </div>
          <Link href="/" className={styles.backPillLight}>
            ← Back to Website
          </Link>
        </div>

        <div className={styles.wideBody}>
          <div className={styles.toggleRow}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${
                providerType === 'doctor' ? styles.toggleBtnActive : ''
              }`}
              onClick={() => setProviderType('doctor')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <polyline points="16 11 18 13 22 9" />
              </svg>
              <span>Register as Doctor</span>
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${
                providerType === 'lab' ? styles.toggleBtnActive : ''
              }`}
              onClick={() => setProviderType('lab')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 3h6" />
                <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
              </svg>
              <span>Register as Laboratory</span>
            </button>
          </div>

<<<<<<< HEAD
          {error && <div className={styles.errorBox} role="alert">{error}</div>}
          {successMsg && <div className={styles.successBox} role="status">{successMsg}</div>}

          {/* 4-Step Wizard Progress Stepper */}
          <div className={styles.wizardStepper} role="group" aria-label="Registration steps">
=======
          {error && <div className={styles.errorBox}>{error}</div>}
          {successMsg && <div className={styles.successBox}>{successMsg}</div>}

          {/* 4-Step Wizard Progress Stepper */}
          <div className={styles.wizardStepper} role="tablist" aria-label="Registration Steps">
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            {wizardSteps.map((item, idx) => {
              const isCompleted = step > item.num;
              const isActive = step === item.num;
              const canJump = item.num <= step;
              return (
                <div key={item.num} className={styles.wizardStepItem}>
                  <button
                    type="button"
                    disabled={!canJump}
<<<<<<< HEAD
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={item.label}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    onClick={() => canJump && setStep(item.num)}
                    className={`${styles.wizardStepBtn} ${
                      isActive ? styles.wizardStepActive : ''
                    } ${isCompleted ? styles.wizardStepDone : ''}`}
                  >
                    <span className={styles.wizardStepCircle}>
                      {isCompleted ? (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        item.num
                      )}
                    </span>
                    <span className={styles.wizardStepLabel}>{item.label}</span>
                  </button>
                  {idx < wizardSteps.length - 1 && (
                    <div
                      className={`${styles.wizardStepLine} ${
                        step > item.num ? styles.wizardStepLineDone : ''
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
            {step === 1 && (
            <div className={styles.sectionCard}>
              <div className={styles.sectionTitleRow}>
                <span className={styles.sectionNum}>1</span>
                <span>Account Credentials</span>
              </div>
              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-name">Full Name / Owner Name</label>
                  <input
                    id="provider-name" autoComplete="name"
=======
                  <label className={styles.label}>Full Name / Owner Name</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    style={{ background: '#ffffff' }}
                    placeholder={providerType === 'doctor' ? 'Dr. Priya Sharma' : 'Rajesh Mehta'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-email">Email Address</label>
                  <input
                    id="provider-email" autoComplete="email"
=======
                  <label className={styles.label}>Email Address</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="email"
                    required
                    className={styles.input}
                    style={{ background: '#ffffff' }}
                    placeholder="provider@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-mobile">Mobile Number (10 digits)</label>
                  <input
                    id="provider-mobile" autoComplete="tel"
=======
                  <label className={styles.label}>Mobile Number (10 digits)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    pattern="[0-9]{10}"
                    className={styles.input}
                    style={{ background: '#ffffff' }}
                    placeholder="9876543210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-password">Password (min 6 chars)</label>
                  <input
                    id="provider-password" autoComplete="new-password"
=======
                  <label className={styles.label}>Password (min 6 chars)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="password"
                    required
                    minLength={6}
                    className={styles.input}
                    style={{ background: '#ffffff' }}
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.field} style={{ marginTop: '0.85rem' }}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-photo">
=======
                <label className={styles.label}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  {providerType === 'doctor'
                    ? 'Doctor Profile Photo (Shown on Website Cards)'
                    : 'Laboratory Photo / Logo (Shown on Website Cards)'}
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.75rem 0.9rem',
                    borderRadius: '12px',
                    border: '1.5px dashed #cbe0d2',
                    background: '#f8fbf9',
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{
                      width: '58px',
                      height: '58px',
                      borderRadius: providerType === 'doctor' ? '50%' : '14px',
                      background: '#eaf6ee',
                      border: '1.5px solid #cbe0d2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      flexShrink: 0,
                      color: 'var(--primary-green-dark)',
                    }}
                  >
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Preview"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : providerType === 'doctor' ? (
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 3h6" />
                        <path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                        <path d="M7.5 15h9" />
                      </svg>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <input
                      type="file"
<<<<<<< HEAD
                      id="provider-photo"
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      className={styles.input}
                      style={{ background: '#ffffff', padding: '0.45rem 0.65rem' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setPhotoFile(file);
                        if (photoPreview) URL.revokeObjectURL(photoPreview);
                        setPhotoPreview(file ? URL.createObjectURL(file) : '');
                      }}
                    />
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      JPG, PNG or WEBP (Max 5MB). Displayed publicly on Doctor Setu cards.
                    </span>
                  </div>
                </div>
              </div>
            </div>
            )}

          {step === 2 && (providerType === 'doctor' ? (
            <div className={styles.sectionCard}>
              <div className={styles.sectionTitleRow}>
                <span className={styles.sectionNum}>2</span>
                <span>Doctor Credentials & Practice</span>
              </div>
              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-departmentId">Department / Speciality</label>
                  <select
                    id="provider-departmentId"
=======
                  <label className={styles.label}>Department / Speciality</label>
                  <select
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    required
                    className={styles.select}
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.icon} {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-qualification">Qualification</label>
                  <input
                    id="provider-qualification"
=======
                  <label className={styles.label}>Qualification</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="MBBS, MD (Cardiology)"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-regNo">Registration Number</label>
                  <input
                    id="provider-regNo"
=======
                  <label className={styles.label}>Registration Number</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="MCI-12345"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-regCouncil">Medical Council</label>
                  <input
                    id="provider-regCouncil"
=======
                  <label className={styles.label}>Medical Council</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="Gujarat Medical Council"
                    value={regCouncil}
                    onChange={(e) => setRegCouncil(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-experience">Experience (Years)</label>
                  <input
                    id="provider-experience"
=======
                  <label className={styles.label}>Experience (Years)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="number"
                    min={0}
                    required
                    className={styles.input}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-fees">Consultation Fees (₹)</label>
                  <input
                    id="provider-fees"
=======
                  <label className={styles.label}>Consultation Fees (₹)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="number"
                    min={0}
                    required
                    className={styles.input}
                    value={fees}
                    onChange={(e) => setFees(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-clinicName">Clinic / Hospital Name</label>
                  <input
                    id="provider-clinicName"
=======
                  <label className={styles.label}>Clinic / Hospital Name</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="Apollo Heart Care"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-consultType">Consultation Mode</label>
                  <select
                    id="provider-consultType"
=======
                  <label className={styles.label}>Consultation Mode</label>
                  <select
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    className={styles.select}
                    value={consultType}
                    onChange={(e) =>
                      setConsultType(e.target.value as 'online' | 'offline' | 'both')
                    }
                  >
                    <option value="both">Both Online & Clinic</option>
                    <option value="online">Online Video Only</option>
                    <option value="offline">Clinic Visit Only</option>
                  </select>
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-languages">Languages (comma separated)</label>
                  <input
                    id="provider-languages"
=======
                  <label className={styles.label}>Languages (comma separated)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    className={styles.input}
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-symptomTags">Symptom Tags (comma separated)</label>
                  <input
                    id="provider-symptomTags"
=======
                  <label className={styles.label}>Symptom Tags (comma separated)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    className={styles.input}
                    placeholder="Chest Pain, BP, Fever"
                    value={symptomTags}
                    onChange={(e) => setSymptomTags(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.field}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-bio">Short Bio</label>
                <textarea
                  id="provider-bio"
=======
                <label className={styles.label}>Short Bio</label>
                <textarea
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  className={styles.textarea}
                  placeholder="Describe your clinical experience..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>
          ) : (
            <div className={styles.sectionCard}>
              <div className={styles.sectionTitleRow}>
                <span className={styles.sectionNum}>2</span>
                <span>Laboratory Details</span>
              </div>
              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-labName">Laboratory Name</label>
                  <input
                    id="provider-labName"
=======
                  <label className={styles.label}>Laboratory Name</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="Apex Diagnostics Lab"
                    value={labName}
                    onChange={(e) => setLabName(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-contactPerson">Contact Person</label>
                  <input
                    id="provider-contactPerson"
=======
                  <label className={styles.label}>Contact Person</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="Lab Manager Name"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-licenseNo">Clinical License No.</label>
                  <input
                    id="provider-licenseNo"
=======
                  <label className={styles.label}>Clinical License No.</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    required
                    className={styles.input}
                    placeholder="LAB-GJ-9876"
                    value={licenseNo}
                    onChange={(e) => setLicenseNo(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-nablNo">NABL Accreditation No. (Optional)</label>
                  <input
                    id="provider-nablNo"
=======
                  <label className={styles.label}>NABL Accreditation No. (Optional)</label>
                  <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    type="text"
                    className={styles.input}
                    placeholder="MC-1234"
                    value={nablNo}
                    onChange={(e) => setNablNo(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.gridTwo}>
                <div className={styles.field}>
<<<<<<< HEAD
                  <label className={styles.label} htmlFor="provider-homeCollection">Home Sample Collection</label>
                  <select
                    id="provider-homeCollection"
=======
                  <label className={styles.label}>Home Sample Collection</label>
                  <select
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                    className={styles.select}
                    value={homeCollection}
                    onChange={(e) => setHomeCollection(e.target.value)}
                  >
                    <option value="true">Yes — Available</option>
                    <option value="false">No — Lab Visit Only</option>
                  </select>
                </div>
                <div className={styles.gridTwo}>
                  <div className={styles.field}>
<<<<<<< HEAD
                    <label className={styles.label} htmlFor="provider-opensAt">Opens At</label>
                    <input
                      id="provider-opensAt"
=======
                    <label className={styles.label}>Opens At</label>
                    <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      type="text"
                      required
                      className={styles.input}
                      value={opensAt}
                      onChange={(e) => setOpensAt(e.target.value)}
                    />
                  </div>
                  <div className={styles.field}>
<<<<<<< HEAD
                    <label className={styles.label} htmlFor="provider-closesAt">Closes At</label>
                    <input
                      id="provider-closesAt"
=======
                    <label className={styles.label}>Closes At</label>
                    <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      type="text"
                      required
                      className={styles.input}
                      value={closesAt}
                      onChange={(e) => setClosesAt(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.field}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-about">About Laboratory</label>
                <textarea
                  id="provider-about"
=======
                <label className={styles.label}>About Laboratory</label>
                <textarea
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  className={styles.textarea}
                  placeholder="Describe your lab facilities & turnaround time..."
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
              </div>
            </div>
          ))}

          {step === 3 && (
          <div className={styles.sectionCard}>
            <div className={styles.sectionTitleRow}>
              <span className={styles.sectionNum}>3</span>
              <span>Practice / Lab Address</span>
            </div>
            <div className={styles.field}>
<<<<<<< HEAD
              <label className={styles.label} htmlFor="provider-address">Street Address</label>
              <input
                id="provider-address"
=======
              <label className={styles.label}>Street Address</label>
              <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                type="text"
                required
                className={styles.input}
                placeholder="Plot 42, SG Highway"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className={styles.gridThree}>
              <div className={styles.field}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-city">City</label>
                <input
                  id="provider-city"
=======
                <label className={styles.label}>City</label>
                <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type="text"
                  required
                  className={styles.input}
                  placeholder="Ahmedabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className={styles.field}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-stateName">State</label>
                <input
                  id="provider-stateName"
=======
                <label className={styles.label}>State</label>
                <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type="text"
                  required
                  className={styles.input}
                  placeholder="Gujarat"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
<<<<<<< HEAD
                <label className={styles.label} htmlFor="provider-pincode">Pincode (6 digits)</label>
                <input
                  id="provider-pincode"
=======
                <label className={styles.label}>Pincode (6 digits)</label>
                <input
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  className={styles.input}
                  placeholder="380015"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
              </div>
            </div>
          </div>
          )}

          {step === 4 && (
          <div className={styles.sectionCard}>
            <div className={styles.sectionTitleRow}>
              <span className={styles.sectionNum}>4</span>
              <span>Verification Documents (Private & Admin-Only)</span>
            </div>
            <div className={styles.docBox}>
            {docs.map((row, idx) => (
              <div key={idx} className={styles.docRow}>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Document Type (e.g. Degree / License)"
                  value={row.docType}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDocs((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, docType: val } : item))
                    );
                  }}
                />
                <input
                  type="file"
<<<<<<< HEAD
                  aria-label={`Supporting document ${idx + 1}`}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    setDocs((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, file } : item))
                    );
                  }}
                />
                {docs.length > 1 && (
                  <button
                    type="button"
                    className={styles.smallBtn}
                    onClick={() => removeDocRow(idx)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <div>
              <button type="button" className={styles.smallBtn} onClick={addDocRow}>
                + Add Another Document
              </button>
            </div>
          </div>
          </div>
          )}

          <div className={styles.wizardActions}>
            {step > 1 ? (
              <button
                type="button"
                className={styles.wizardBackBtn}
                onClick={handlePrevStep}
              >
                ← Back
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                type="button"
                className={styles.submitBtn}
                style={{ width: 'auto', minWidth: '170px' }}
                onClick={handleNextStep}
              >
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                className={styles.submitBtn}
                style={{ width: 'auto', minWidth: '230px' }}
                disabled={loading}
              >
                {loading ? 'Submitting Application...' : 'Submit Provider Application →'}
              </button>
            )}
          </div>
        </form>

        <div className={styles.footerLinks}>
          <span>
            Already approved?{' '}
            <Link href="/login" className={styles.link}>
              Sign In
            </Link>
          </span>
          <span>
            Looking to book an appointment?{' '}
            <Link href="/register" className={styles.link}>
              Register as Patient
            </Link>
          </span>
        </div>
        </div>
      </div>
    </main>
  );
}