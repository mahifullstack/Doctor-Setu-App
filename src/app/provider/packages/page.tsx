'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface PackageRow {
  id: string;
  name: string;
  price: number;
  reportTime: string;
  isPackage: boolean;
  includedTests: string[];
}

export default function ProviderPackagesPage() {
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('999');
  const [included, setIncluded] = useState('CBC, Lipid Profile, LFT, KFT, Thyroid');
  const [forbidden, setForbidden] = useState(false);

  const load = async () => {
    const res = await fetch('/api/provider/tests');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: PackageRow[] | null };
    if (json.success && json.data) setPackages(json.data.filter((t) => t.isPackage));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/provider/tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        price: Number(price),
        sampleType: 'Blood & Urine',
        reportTime: '12-24 Hours',
        isPackage: true,
        includedTests: included.split(',').map((s) => s.trim()).filter(Boolean),
      }),
    });
    setName('');
    load();
  };

  const removePkg = async (id: string) => {
    await fetch(`/api/provider/tests?id=${id}`, { method: 'DELETE' });
    load();
  };

  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Health Packages</h1>
      </div>

      <div className={styles.card}>
        <form onSubmit={handleAdd} className={styles.toolbar}>
          <input className={styles.input} placeholder="Package Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="number" className={styles.input} placeholder="Price (₹)" style={{ width: '110px' }} value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input className={styles.input} placeholder="Included Tests (comma separated)" style={{ flex: 1 }} value={included} onChange={(e) => setIncluded(e.target.value)} />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Add Package</button>
        </form>
      </div>

      <div className={styles.card}>
        {packages.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No health packages created yet.</p>
        ) : (
          packages.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-light)' }}>
              <div>
                <strong>{p.name}</strong> — ₹{p.price}
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{p.includedTests.join(', ')}</div>
              </div>
              <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => removePkg(p.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

