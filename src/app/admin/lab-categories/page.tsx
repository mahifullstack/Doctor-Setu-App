'use client';

import { FormEvent, useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface LabCategoryRow {
  id: string;
  name: string;
  nameHi: string;
  nameGu: string;
  icon: string;
  slug: string;
  keywords: string[];
  isActive: boolean;
}

export default function AdminLabCategoriesPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [categories, setCategories] = useState<LabCategoryRow[]>([]);
  const [name, setName] = useState('');
  const [keywordsText, setKeywordsText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
<<<<<<< HEAD
=======
  const [msg, setMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const load = async () => {
    const res = await fetch('/api/admin/lab-categories');
    const json = (await res.json()) as { success: boolean; data: LabCategoryRow[] | null };
    if (json.success && json.data) setCategories(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setKeywordsText('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
<<<<<<< HEAD
=======
    setMsg('');
    setErrMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    const keywords = keywordsText
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);

    const payload = {
      name,
      keywords,
    };

    const res = editingId
      ? await fetch(`/api/admin/lab-categories/${editingId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      : await fetch('/api/admin/lab-categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

    const json = (await res.json()) as { success: boolean; error?: string };
    if (!res.ok || !json.success) {
<<<<<<< HEAD
      showToast(json.error || 'Failed to save diagnostic category.', 'error');
      return;
    }

    showToast(editingId ? 'Diagnostic category updated.' : 'Diagnostic category added.', 'success');
=======
      setErrMsg(json.error || 'Failed to save diagnostic category.');
      return;
    }

    setMsg(editingId ? 'Diagnostic category updated.' : 'Diagnostic category added.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    resetForm();
    load();
  };

  const toggleActive = async (cat: LabCategoryRow) => {
    await fetch(`/api/admin/lab-categories/${cat.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !cat.isActive }),
    });
    load();
  };

  const removeCategory = async (id: string) => {
    if (!confirm('Delete this diagnostic category?')) return;
    await fetch(`/api/admin/lab-categories/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Diagnostic Categories</h1>
          <p className={styles.pageSubtitle}>
            Manage laboratory & diagnostic test categories shown in the website Labs & Tests dropdown.
          </p>
        </div>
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

      {errMsg && (
        <div
          className={styles.card}
          style={{
            background: '#fef2f2',
            color: '#b91c1c',
            fontWeight: 600,
          }}
        >
          {errMsg}
        </div>
      )}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>
          {editingId ? 'Edit Diagnostic Category' : 'Add New Diagnostic Category'}
        </h2>
<<<<<<< HEAD
        <form onSubmit={handleSubmit} className={styles.entryForm}>
          <div className={styles.entryFields}>
            <label className={styles.field}>
              <span>Category name</span>
              <input
                className={styles.input}
                placeholder="Category Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className={styles.field}>
              <span>Test match keywords</span>
              <input
                className={styles.input}
                placeholder="Test Match Keywords (comma-separated, e.g. cbc, blood)"
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
              />
            </label>
          </div>
          <div className={styles.entryActions}>
            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
              {editingId ? 'Update' : 'Add Category'}
            </button>
            {editingId && (
              <button type="button" className={styles.btn} onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
=======
        <form onSubmit={handleSubmit} className={styles.toolbar}>
          <input
            className={styles.input}
            placeholder="Category Name *"
            style={{ minWidth: '240px', flex: 1 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className={styles.input}
            placeholder="Test Match Keywords (comma-separated, e.g. cbc, blood)"
            style={{ minWidth: '260px', flex: 1 }}
            value={keywordsText}
            onChange={(e) => setKeywordsText(e.target.value)}
          />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            {editingId ? 'Update' : 'Add Category'}
          </button>
          {editingId && (
            <button type="button" className={styles.btn} onClick={resetForm}>
              Cancel
            </button>
          )}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        </form>
      </div>

      <div className={styles.card}>
<<<<<<< HEAD
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Lab categories table">
=======
        <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th>Test Filter Keywords</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                      {cat.name}
                    </div>
                  </td>
                  <td>
                    <code
                      style={{
                        fontSize: '0.78rem',
                        background: '#f3f7f4',
                        color: 'var(--primary-green-dark)',
                        padding: '0.18rem 0.5rem',
                        borderRadius: '6px',
                      }}
                    >
                      {cat.slug}
                    </code>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {cat.keywords.length > 0 ? cat.keywords.join(', ') : '—'}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`${styles.pill} ${
                        cat.isActive ? styles.pillApproved : styles.pillRejected
                      }`}
                    >
                      {cat.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className={styles.btn}
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        onClick={() => {
                          setEditingId(cat.id);
                          setName(cat.name);
                          setKeywordsText(cat.keywords.join(', '));
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.btn}
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        onClick={() => toggleActive(cat)}
                      >
                        {cat.isActive ? 'Disable' : 'Enable'}
                      </button>
                      <button
                        type="button"
                        className={styles.btn}
                        style={{
                          padding: '0.35rem 0.7rem',
                          fontSize: '0.78rem',
                          whiteSpace: 'nowrap',
                          background: '#fef2f2',
                          color: '#b91c1c',
                          borderColor: '#fecaca',
                        }}
                        onClick={() => removeCategory(cat.id)}
                      >
                        Delete
                      </button>
                    </div>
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

