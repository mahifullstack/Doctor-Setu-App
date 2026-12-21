'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';

export default function PatientProfilePage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [allergies, setAllergies] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    fetch('/api/patient/profile')
      .then((res) => res.json())
      .then((json: { success: boolean; data: Record<string, string> | null }) => {
        if (json.success && json.data) {
          setName(json.data.name || '');
          setBloodGroup(json.data.bloodGroup || '');
          setAllergies(json.data.allergies || '');
          setAddress(json.data.address || '');
          setCity(json.data.city || '');
          setPincode(json.data.pincode || '');
        }
      });
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/patient/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, bloodGroup, allergies, address, city, pincode }),
    });
    const json = (await res.json()) as { success: boolean };
    if (json.success) showToast('Profile updated successfully.', 'success');
    else showToast('Failed to update profile.', 'error');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Medical Profile</h1>
      </div>
      <div className={styles.card} style={{ maxWidth: '560px' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <label className={styles.field}>
            <span>Full name</span>
            <input className={styles.input} placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className={styles.field}>
            <span>Blood group</span>
            <input className={styles.input} placeholder="Blood Group (e.g. O+)" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
          </label>
          <label className={styles.field}>
            <span>Allergies (optional)</span>
            <input className={styles.input} placeholder="Allergies (if any)" value={allergies} onChange={(e) => setAllergies(e.target.value)} />
          </label>
          <label className={styles.field}>
            <span>Address</span>
            <input className={styles.input} placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </label>
          <div className={styles.formPair}>
            <label className={styles.field}>
              <span>City</span>
              <input className={styles.input} placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Pincode</span>
              <input className={styles.input} placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} />
            </label>
          </div>
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Save Profile</button>
        </form>
      </div>
    </div>
  );
}

