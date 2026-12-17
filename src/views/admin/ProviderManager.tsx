'use client';

<<<<<<< HEAD
import { Dialog } from '@/views/components/Dialog/Dialog';

import { useCallback, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useCallback, useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ProviderListRow {
  id: string;
  type: 'doctor' | 'lab';
  status: string;
  isVerified: boolean;
  user: { name: string; email: string; mobile: string } | null;
  doctorProfile: { departmentName: string; fees: number; city: string; clinicName: string } | null;
  labProfile: { labName: string; city: string; licenseNo: string } | null;
}

export function ProviderManager({ providerType }: { providerType: 'doctor' | 'lab' }) {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [rows, setRows] = useState<ProviderListRow[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProviderListRow | null>(null);
  const [editFees, setEditFees] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editName, setEditName] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ type: providerType, status: statusFilter, q });
    const res = await fetch(`/api/admin/providers?${params.toString()}`);
    const json = (await res.json()) as { success: boolean; data: ProviderListRow[] | null };
    if (json.success && json.data) setRows(json.data);
    setLoading(false);
  }, [providerType, statusFilter, q]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: string) => {
<<<<<<< HEAD
    if (
      (status === 'suspended' || status === 'rejected') &&
      !window.confirm(`Are you sure you want to ${status === 'suspended' ? 'suspend/block' : 'reject'} this provider?`)
    ) {
      return;
    }
    const res = await fetch(`/api/admin/providers/${id}`, {
=======
    await fetch(`/api/admin/providers/${id}`, {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast(`Provider ${status} successfully.`, 'success');
      load();
    } else {
      showToast(json.error || 'Failed to update provider status.', 'error');
    }
  };

  const toggleVerified = async (id: string, isVerified: boolean) => {
    const res = await fetch(`/api/admin/providers/${id}`, {
=======
    load();
  };

  const toggleVerified = async (id: string, isVerified: boolean) => {
    await fetch(`/api/admin/providers/${id}`, {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isVerified }),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast(
        isVerified ? 'Provider marked as Verified.' : 'Provider marked as Unverified.',
        'success'
      );
      load();
    } else {
      showToast(json.error || 'Failed to update verification badge.', 'error');
    }
=======
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this provider permanently?')) return;
<<<<<<< HEAD
    const res = await fetch(`/api/admin/providers/${id}`, { method: 'DELETE' });
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Provider deleted successfully.', 'success');
      load();
    } else {
      showToast(json.error || 'Failed to delete provider.', 'error');
    }
=======
    await fetch(`/api/admin/providers/${id}`, { method: 'DELETE' });
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  const openEdit = (row: ProviderListRow) => {
    setEditing(row);
    setEditFees(String(row.doctorProfile?.fees ?? 500));
    setEditCity(row.type === 'doctor' ? row.doctorProfile?.city || '' : row.labProfile?.city || '');
    setEditName(row.type === 'doctor' ? row.doctorProfile?.clinicName || '' : row.labProfile?.labName || '');
  };

  const saveEdit = async () => {
    if (!editing) return;
<<<<<<< HEAD
    const res = await fetch(`/api/admin/providers/${editing.id}`, {
=======
    await fetch(`/api/admin/providers/${editing.id}`, {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        editing.type === 'doctor'
          ? { fees: Number(editFees), city: editCity, clinicName: editName }
          : { city: editCity, labName: editName }
      ),
    });
<<<<<<< HEAD
    const json = (await res.json()) as { success: boolean; error?: string };
    if (res.ok && json.success) {
      showToast('Provider details updated successfully.', 'success');
      setEditing(null);
      load();
    } else {
      showToast(json.error || 'Failed to update provider details.', 'error');
    }
=======
    setEditing(null);
    load();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>
            {providerType === 'doctor' ? 'Manage Doctors' : 'Manage Laboratories'}
          </h1>
          <p className={styles.pageSubtitle}>
            Search, filter, edit details, suspend/activate, or remove providers.
          </p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar} style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <input
            type="text"
            className={styles.input}
            style={{ minWidth: '270px', flex: '1 1 260px', maxWidth: '380px' }}
            placeholder="Search by name, clinic/lab, or city..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
<<<<<<< HEAD
            aria-label="Provider status"
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : rows.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No records found.</p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Providers table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>{providerType === 'doctor' ? 'Department / Clinic' : 'License No'}</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Badge</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>
                        {r.type === 'lab' ? r.labProfile?.labName || r.user?.name : r.user?.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{r.user?.email}</div>
                    </td>
                    <td>
                      {r.type === 'doctor' ? (
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                            {r.doctorProfile?.departmentName || 'General'}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {r.doctorProfile?.clinicName ? `${r.doctorProfile.clinicName} • ` : ''}₹{r.doctorProfile?.fees ?? 0}
                          </div>
                        </div>
                      ) : (
                        <span style={{ fontWeight: 600 }}>{r.labProfile?.licenseNo}</span>
                      )}
                    </td>
                    <td>{r.type === 'doctor' ? r.doctorProfile?.city : r.labProfile?.city}</td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          r.status === 'approved'
                            ? styles.pillApproved
                            : r.status === 'pending'
                            ? styles.pillPending
                            : styles.pillRejected
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          r.isVerified ? styles.pillApproved : styles.pillPending
                        }`}
                      >
                        {r.isVerified ? 'Verified' : 'Unverified'}
                      </span>
                    </td>
                    <td>
                      <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.38rem' }}>
                        <button
                          type="button"
                          className={styles.btn}
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem', whiteSpace: 'nowrap' }}
                          onClick={() => openEdit(r)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={styles.btn}
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem', whiteSpace: 'nowrap' }}
                          onClick={() => toggleVerified(r.id, !r.isVerified)}
                        >
                          {r.isVerified ? 'Unverify' : 'Verify'}
                        </button>
                        {r.status === 'approved' ? (
                          <button
                            type="button"
                            className={styles.btn}
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem', whiteSpace: 'nowrap' }}
                            onClick={() => updateStatus(r.id, 'suspended')}
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            type="button"
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            style={{ padding: '0.35rem 0.65rem', fontSize: '0.76rem', whiteSpace: 'nowrap' }}
                            onClick={() => updateStatus(r.id, 'approved')}
                          >
                            Activate
                          </button>
                        )}
                        <button
                          type="button"
                          className={styles.btn}
                          style={{
                            padding: '0.35rem 0.65rem',
                            fontSize: '0.76rem',
                            whiteSpace: 'nowrap',
                            background: '#fef2f2',
                            color: '#b91c1c',
                            borderColor: '#fecaca',
                          }}
                          onClick={() => handleDelete(r.id)}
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
        )}
      </div>

      {editing && (
<<<<<<< HEAD
        <Dialog titleId="edit-provider-title" onDismiss={() => setEditing(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '440px' }}>
            <h2 id="edit-provider-title" className={styles.cardTitle}>Edit Provider</h2>
=======
        <div className={styles.modalOverlay} onClick={() => setEditing(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.cardTitle}>Edit Provider</h2>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                  {editing.type === 'doctor' ? 'Clinic Name' : 'Lab Name'}
                </div>
                <input className={styles.input} style={{ width: '100%' }} value={editName} onChange={(e) => setEditName(e.target.value)} />
              </label>
              <label>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>City</div>
                <input className={styles.input} style={{ width: '100%' }} value={editCity} onChange={(e) => setEditCity(e.target.value)} />
              </label>
              {editing.type === 'doctor' && (
                <label>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>Consultation Fees (₹)</div>
                  <input type="number" className={styles.input} style={{ width: '100%' }} value={editFees} onChange={(e) => setEditFees(e.target.value)} />
                </label>
              )}
              <div className={styles.btnGroup}>
                <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={saveEdit}>
                  Save Changes
                </button>
                <button type="button" className={styles.btn} onClick={() => setEditing(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
<<<<<<< HEAD
        </Dialog>
=======
        </div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      )}
    </div>
  );
}

