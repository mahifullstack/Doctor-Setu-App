'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ProfilePayload {
  type: 'doctor' | 'lab';
  slug: string;
  user: { name: string; email: string; mobile: string } | null;
  profile: Record<string, unknown> | null;
  documents: { id: string; docType: string; originalName: string }[];
}

export default function ProviderProfilePage() {
  const [data, setData] = useState<ProfilePayload | null>(null);

  // Account fields
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  // Doctor fields
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [regNo, setRegNo] = useState('');
  const [regCouncil, setRegCouncil] = useState('');
  const [fees, setFees] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [consultType, setConsultType] = useState<'online' | 'offline' | 'both'>('both');
  const [languages, setLanguages] = useState('');
  const [symptomTags, setSymptomTags] = useState('');
  const [bio, setBio] = useState('');

  // Lab fields
  const [labName, setLabName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [nablNo, setNablNo] = useState('');
  const [homeCollection, setHomeCollection] = useState('true');
  const [opensAt, setOpensAt] = useState('');
  const [closesAt, setClosesAt] = useState('');
  const [about, setAbout] = useState('');

  // Shared location fields
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');

<<<<<<< HEAD
  const { showToast } = useToast();
=======
  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/provider/profile')
      .then((res) => res.json())
      .then((json: { success: boolean; data: ProfilePayload | null }) => {
        if (json.success && json.data) {
          setData(json.data);
          setOwnerName(json.data.user?.name ?? '');
          setEmail(json.data.user?.email ?? '');
          setMobile(json.data.user?.mobile ?? '');

          const p = json.data.profile || {};
          setAddress(String(p.address ?? ''));
          setCity(String(p.city ?? ''));
          setStateName(String(p.state ?? ''));
          setPincode(String(p.pincode ?? ''));

          if (json.data.type === 'doctor') {
            setQualification(String(p.qualification ?? ''));
            setExperience(String(p.experience ?? 0));
            setRegNo(String(p.regNo ?? ''));
            setRegCouncil(String(p.regCouncil ?? ''));
            setFees(String(p.fees ?? 500));
            setClinicName(String(p.clinicName ?? ''));
            setConsultType((p.consultType as 'online' | 'offline' | 'both') || 'both');
            setLanguages(Array.isArray(p.languages) ? p.languages.join(', ') : String(p.languages ?? ''));
            setSymptomTags(Array.isArray(p.symptomTags) ? p.symptomTags.join(', ') : String(p.symptomTags ?? ''));
            setBio(String(p.bio ?? ''));
          } else {
            setLabName(String(p.labName ?? ''));
            setContactPerson(String(p.contactPerson ?? ''));
            setLicenseNo(String(p.licenseNo ?? ''));
            setNablNo(String(p.nablNo ?? ''));
            setHomeCollection(p.homeCollection === false ? 'false' : 'true');
            setOpensAt(String(p.opensAt ?? ''));
            setClosesAt(String(p.closesAt ?? ''));
            setAbout(String(p.about ?? ''));
          }
        }
      });
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!data) return;
<<<<<<< HEAD
=======
    setMsg('');
    setErrorMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    setSaving(true);

    const payload =
      data.type === 'doctor'
        ? {
            name: ownerName,
            mobile,
            qualification,
            experience: Number(experience),
            regNo,
            regCouncil,
            fees: Number(fees),
            clinicName,
            consultType,
            languages,
            symptomTags,
            bio,
            address,
            city,
            state: stateName,
            pincode,
          }
        : {
            name: ownerName,
            mobile,
            labName,
            contactPerson,
            licenseNo,
            nablNo,
            homeCollection: homeCollection === 'true',
            opensAt,
            closesAt,
            about,
            address,
            city,
            state: stateName,
            pincode,
          };

    try {
      const res = await fetch('/api/provider/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (json.success) {
<<<<<<< HEAD
        showToast('Profile updated successfully. Changes are now live on the website.', 'success');
      } else {
        showToast(json.error || 'Failed to update profile.', 'error');
      }
    } catch {
      showToast('Network error while saving profile.', 'error');
=======
        setMsg('Profile updated successfully. Changes are now live on the website.');
      } else {
        setErrorMsg(json.error || 'Failed to update profile.');
      }
    } catch {
      setErrorMsg('Network error while saving profile.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    }
    setSaving(false);
  };

<<<<<<< HEAD
  if (!data) return <div className={styles.card} role="status">Loading profile...</div>;
=======
  if (!data) return <div className={styles.card}>Loading profile...</div>;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const publicUrl = `/${data.type === 'doctor' ? 'doctors' : 'labs'}/${data.slug}`;

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Profile</h1>
          <p className={styles.pageSubtitle}>
            Edit your registration details — updates sync directly to the public website.
          </p>
        </div>
        <Link href={publicUrl} target="_blank" className={`${styles.btn} ${styles.btnSecondary}`}>
          View Public Profile ↗
        </Link>
      </div>

<<<<<<< HEAD
=======
      {msg && (
        <div
          className={styles.card}
          style={{
            background: 'var(--primary-green-light)',
            color: 'var(--primary-green-dark)',
            fontWeight: 600,
          }}
        >
          {msg}
        </div>
      )}

      {errorMsg && (
        <div
          className={styles.card}
          style={{ background: '#fef2f2', color: '#b91c1c', borderColor: '#fecaca', fontWeight: 600 }}
        >
          {errorMsg}
        </div>
      )}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* 1. Account Credentials */}
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <h2 className={styles.cardTitle}>1. Account Information</h2>
<<<<<<< HEAD
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
=======
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                {data.type === 'doctor' ? 'Doctor Full Name' : 'Owner Full Name'}
              </div>
              <input
                className={styles.input}
                style={{ width: '100%' }}
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
              />
            </label>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Email Address</div>
              <input
                className={styles.input}
                style={{ width: '100%', background: '#f1f5f9', color: 'var(--text-muted)' }}
                value={email}
                disabled
              />
            </label>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Mobile Number (10 digits)</div>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[0-9]{10}"
                className={styles.input}
                style={{ width: '100%' }}
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </label>
          </div>
        </div>

        {/* 2. Practice / Lab Details */}
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <h2 className={styles.cardTitle}>
            {data.type === 'doctor' ? '2. Doctor Credentials & Practice' : '2. Laboratory Details'}
          </h2>
          {data.type === 'doctor' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Clinic / Hospital Name</div>
                  <input className={styles.input} style={{ width: '100%' }} required value={clinicName} onChange={(e) => setClinicName(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Qualification</div>
                  <input className={styles.input} style={{ width: '100%' }} value={qualification} onChange={(e) => setQualification(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Consultation Fees (₹)</div>
                  <input type="number" min={0} className={styles.input} style={{ width: '100%' }} required value={fees} onChange={(e) => setFees(e.target.value)} />
                </label>
              </div>

<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Registration Number</div>
                  <input className={styles.input} style={{ width: '100%' }} value={regNo} onChange={(e) => setRegNo(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Medical Council</div>
                  <input className={styles.input} style={{ width: '100%' }} value={regCouncil} onChange={(e) => setRegCouncil(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Experience (Years)</div>
                  <input type="number" min={0} className={styles.input} style={{ width: '100%' }} value={experience} onChange={(e) => setExperience(e.target.value)} />
                </label>
              </div>

<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Consultation Mode</div>
                  <select className={styles.select} style={{ width: '100%' }} value={consultType} onChange={(e) => setConsultType(e.target.value as 'online' | 'offline' | 'both')}>
                    <option value="both">Both Online &amp; Clinic</option>
                    <option value="online">Online Video Only</option>
                    <option value="offline">Clinic Visit Only</option>
                  </select>
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Languages (comma separated)</div>
                  <input className={styles.input} style={{ width: '100%' }} value={languages} onChange={(e) => setLanguages(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Symptom Tags (comma separated)</div>
                  <input className={styles.input} style={{ width: '100%' }} value={symptomTags} onChange={(e) => setSymptomTags(e.target.value)} />
                </label>
              </div>

              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Short Bio</div>
                <textarea className={styles.textarea} value={bio} onChange={(e) => setBio(e.target.value)} />
              </label>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Laboratory Name</div>
                  <input className={styles.input} style={{ width: '100%' }} required value={labName} onChange={(e) => setLabName(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Contact Person</div>
                  <input className={styles.input} style={{ width: '100%' }} required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Home Sample Collection</div>
                  <select className={styles.select} style={{ width: '100%' }} value={homeCollection} onChange={(e) => setHomeCollection(e.target.value)}>
                    <option value="true">Yes — Available</option>
                    <option value="false">No — Lab Visit Only</option>
                  </select>
                </label>
              </div>

<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.9rem' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Clinical License No.</div>
                  <input className={styles.input} style={{ width: '100%' }} value={licenseNo} onChange={(e) => setLicenseNo(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>NABL Accreditation No.</div>
                  <input className={styles.input} style={{ width: '100%' }} value={nablNo} onChange={(e) => setNablNo(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Opens At</div>
                  <input className={styles.input} style={{ width: '100%' }} value={opensAt} onChange={(e) => setOpensAt(e.target.value)} />
                </label>
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Closes At</div>
                  <input className={styles.input} style={{ width: '100%' }} value={closesAt} onChange={(e) => setClosesAt(e.target.value)} />
                </label>
              </div>

              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>About Laboratory</div>
                <textarea className={styles.textarea} value={about} onChange={(e) => setAbout(e.target.value)} />
              </label>
            </div>
          )}
        </div>

        {/* 3. Address & Location */}
        <div className={styles.card} style={{ marginBottom: 0 }}>
          <h2 className={styles.cardTitle}>3. Practice / Lab Address</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Street Address</div>
              <input className={styles.input} style={{ width: '100%' }} value={address} onChange={(e) => setAddress(e.target.value)} />
            </label>
<<<<<<< HEAD
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.9rem' }}>
=======
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.9rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>City</div>
                <input className={styles.input} style={{ width: '100%' }} required value={city} onChange={(e) => setCity(e.target.value)} />
              </label>
              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>State</div>
                <input className={styles.input} style={{ width: '100%' }} value={stateName} onChange={(e) => setStateName(e.target.value)} />
              </label>
              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Pincode</div>
                <input className={styles.input} style={{ width: '100%' }} value={pincode} onChange={(e) => setPincode(e.target.value)} />
              </label>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem' }}>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={saving}>
              {saving ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </div>
        </div>
      </form>

      <div className={styles.card} style={{ marginTop: '1.25rem' }}>
        <h2 className={styles.cardTitle}>Submitted Verification Documents</h2>
        {data.documents.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No uploaded documents (seeded profile).</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {data.documents.map((d) => (
              <div
                key={d.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '10px',
                  background: '#f8fbf9',
                  border: '1px solid rgba(59, 130, 86, 0.14)',
                  fontSize: '0.86rem',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary-green-dark)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <strong>{d.docType}</strong>
                <span style={{ color: 'var(--text-muted)' }}>— {d.originalName}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
