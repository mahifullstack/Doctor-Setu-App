'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface DeptRow {
  id: string;
  name: string;
  nameHi: string;
  icon: string;
  slug: string;
  description: string;
  isActive: boolean;
}

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState<DeptRow[]>([]);
  const [name, setName] = useState('');
  const [nameHi, setNameHi] = useState('');
  const [icon, setIcon] = useState('🩺');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/admin/departments');
    const json = (await res.json()) as { success: boolean; data: DeptRow[] | null };
    if (json.success && json.data) setDepartments(json.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg('');
    if (editingId) {
      await fetch(`/api/admin/departments/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nameHi, icon, description }),
      });
      setMsg('Department updated.');
    } else {
      await fetch('/api/admin/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, nameHi, icon, description }),
      });
      setMsg('Department added.');
    }
    setName('');
    setNameHi('');
    setIcon('🩺');
    setDescription('');
    setEditingId(null);
    load();
  };

  const toggleActive = async (dept: DeptRow) => {
    await fetch(`/api/admin/departments/${dept.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !dept.isActive }),
    });
    load();
  };

  const removeDept = async (id: string) => {
    if (!confirm('Delete this department?')) return;
    await fetch(`/api/admin/departments/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Departments</h1>
          <p className={styles.pageSubtitle}>Add, edit, toggle, or delete clinical departments.</p>
        </div>
      </div>

      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>{editingId ? 'Edit Department' : 'Add New Department'}</h2>
        <form onSubmit={handleSubmit} className={styles.toolbar}>
          <input
            className={styles.input}
            placeholder="Department Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className={styles.input}
            placeholder="Hindi Title (Optional)"
            value={nameHi}
            onChange={(e) => setNameHi(e.target.value)}
          />
          <input
            className={styles.input}
            placeholder="Description"
            style={{ flex: 1, minWidth: '220px' }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
            {editingId ? 'Update' : 'Add Department'}
          </button>
          {editingId && (
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                setEditingId(null);
                setName('');
                setNameHi('');
                setIcon('🩺');
                setDescription('');
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{d.name}</div>
                    {d.description && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        {d.description}
                      </div>
                    )}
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
                      {d.slug}
                    </code>
                  </td>
                  <td>
                    <span className={`${styles.pill} ${d.isActive ? styles.pillApproved : styles.pillRejected}`}>
                      {d.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className={styles.btn}
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        onClick={() => {
                          setEditingId(d.id);
                          setName(d.name);
                          setNameHi(d.nameHi);
                          setIcon(d.icon);
                          setDescription(d.description);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.btn}
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        onClick={() => toggleActive(d)}
                      >
                        {d.isActive ? 'Disable' : 'Enable'}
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
                        onClick={() => removeDept(d.id)}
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

