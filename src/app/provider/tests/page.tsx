'use client';

import { FormEvent, useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface TestRow {
  id: string;
  name: string;
  price: number;
  sampleType: string;
  reportTime: string;
  isPackage: boolean;
  isActive: boolean;
}

export default function ProviderTestsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [tests, setTests] = useState<TestRow[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('399');
  const [sampleType, setSampleType] = useState('Blood');
  const [reportTime, setReportTime] = useState('12 Hours');
  const [forbidden, setForbidden] = useState(false);

  const load = async () => {
    const res = await fetch('/api/provider/tests');
    if (res.status === 403) {
      setForbidden(true);
      return;
    }
    const json = (await res.json()) as { success: boolean; data: TestRow[] | null };
    if (json.success && json.data) setTests(json.data.filter((t) => !t.isPackage));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
<<<<<<< HEAD
    const res = await fetch('/api/provider/tests', {
=======
    await fetch('/api/provider/tests', {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price: Number(price), sampleType, reportTime, isPackage: false }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Diagnostic test added.', 'success');
      setName('');
      load();
    } else {
      showToast(json.error || 'Failed to add diagnostic test.', 'error');
    }
  };

  const removeTest = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this diagnostic test?')) return;
    const res = await fetch(`/api/provider/tests?id=${id}`, { method: 'DELETE' });
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Diagnostic test deleted.', 'success');
      load();
    } else {
      showToast(json.error || 'Failed to delete diagnostic test.', 'error');
    }
=======
    setName('');
    load();
  };

  const removeTest = async (id: string) => {
    await fetch(`/api/provider/tests?id=${id}`, { method: 'DELETE' });
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  if (forbidden) return <div className={styles.card}>403 Forbidden: Lab access only.</div>;

  return (
    <div>
      <div className={styles.pageHeader}>
<<<<<<< HEAD
        <h1 className={styles.pageTitle}>Diagnostic Tests</h1>
      </div>

      <div className={styles.card}>
        <form onSubmit={handleAdd} className={styles.entryForm}>
          <div className={styles.entryFields}>
            <label className={styles.field}>
              <span>Test name</span>
              <input className={styles.input} placeholder="Test Name (e.g. CBC)" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Price (₹)</span>
              <input type="number" className={styles.input} placeholder="Price (₹)" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Sample type</span>
              <input className={styles.input} placeholder="Sample Type" value={sampleType} onChange={(e) => setSampleType(e.target.value)} required />
            </label>
            <label className={styles.field}>
              <span>Report time</span>
              <input className={styles.input} placeholder="Report Time" value={reportTime} onChange={(e) => setReportTime(e.target.value)} required />
            </label>
          </div>
          <div className={styles.entryActions}>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Add Test</button>
          </div>
=======
        <h1 className={styles.pageTitle}>Diagnostic Tests CRUD</h1>
      </div>

      <div className={styles.card}>
        <form onSubmit={handleAdd} className={styles.toolbar}>
          <input className={styles.input} placeholder="Test Name (e.g. CBC)" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="number" className={styles.input} placeholder="Price (₹)" style={{ width: '110px' }} value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input className={styles.input} placeholder="Sample Type" value={sampleType} onChange={(e) => setSampleType(e.target.value)} required />
          <input className={styles.input} placeholder="Report Time" value={reportTime} onChange={(e) => setReportTime(e.target.value)} required />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Add Test</button>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        </form>
      </div>

      <div className={styles.card}>
<<<<<<< HEAD
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Tests table">
=======
        <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Sample</th>
                <th>Report Time</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 700 }}>{t.name}</td>
                  <td>{t.sampleType}</td>
                  <td>{t.reportTime}</td>
                  <td>₹{t.price}</td>
                  <td>
                    <button type="button" className={`${styles.btn} ${styles.btnDanger}`} onClick={() => removeTest(t.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

