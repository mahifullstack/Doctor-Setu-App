'use client';

<<<<<<< HEAD
import { Dialog } from '@/views/components/Dialog/Dialog';

import { useCallback, useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
=======
import { useCallback, useEffect, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

interface ProviderDocItem {
  id: string;
  docType: string;
  originalName: string;
  mimeType: string;
}

interface ProviderRow {
  id: string;
  type: 'doctor' | 'lab';
  status: 'pending' | 'approved' | 'rejected' | string;
  isVerified?: boolean;
  rejectionReason?: string;
  approvedAt?: string | null;
  slug: string;
  createdAt: string;
  user: { name: string; email: string; mobile: string } | null;
  doctorProfile: {
    departmentName: string;
    qualification: string;
    experience: number;
    regNo: string;
    regCouncil: string;
    fees: number;
    clinicName: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    consultType: string;
    bio: string;
  } | null;
  labProfile: {
    labName: string;
    contactPerson: string;
    licenseNo: string;
    nablNo: string;
    homeCollection: boolean;
    opensAt: string;
    closesAt: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    about: string;
  } | null;
  documents: ProviderDocItem[];
}

export default function AdminApprovalsPage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [items, setItems] = useState<ProviderRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'doctor' | 'lab'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ProviderRow | null>(null);
  const [rejectTarget, setRejectTarget] = useState<ProviderRow | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
<<<<<<< HEAD
=======
  const [actionMsg, setActionMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const loadRequests = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      status: statusFilter,
      type: typeFilter,
    });
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    const res = await fetch(`/api/admin/providers?${params.toString()}`);
    const json = (await res.json()) as { success: boolean; data: ProviderRow[] | null };
    if (json.success && json.data) setItems(json.data);
    setLoading(false);
  }, [statusFilter, typeFilter, searchQuery]);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleApprove = async (providerId: string, isVerified: boolean) => {
<<<<<<< HEAD
=======
    setActionMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch(`/api/admin/providers/${providerId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'approved', isVerified }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
<<<<<<< HEAD
      showToast(
        `Provider approved as ${isVerified ? 'Verified' : 'Unverified'} and published to the website.`,
        'success'
=======
      setActionMsg(
        `Provider approved as ${isVerified ? 'Verified' : 'Unverified'} and published to the website.`
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      );
      setSelected(null);
      loadRequests();
    } else {
<<<<<<< HEAD
      showToast(json.error || 'Failed to approve', 'error');
=======
      setActionMsg(json.error || 'Failed to approve');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    }
  };

  const handleReject = async () => {
    if (!rejectTarget || !rejectionReason.trim()) return;
<<<<<<< HEAD
    if (!window.confirm(`Are you sure you want to reject ${rejectTarget.user?.name || rejectTarget.slug}?`)) return;
=======
    setActionMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch(`/api/admin/providers/${rejectTarget.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'rejected', rejectionReason }),
    });
    const json = (await res.json()) as { success: boolean; error: string | null };
    if (json.success) {
<<<<<<< HEAD
      showToast('Provider rejected with reason.', 'success');
=======
      setActionMsg('Provider rejected with reason.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      setRejectTarget(null);
      setSelected(null);
      setRejectionReason('');
      loadRequests();
    } else {
<<<<<<< HEAD
      showToast(json.error || 'Failed to reject', 'error');
=======
      setActionMsg(json.error || 'Failed to reject');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Provider Approval Requests</h1>
          <p className={styles.pageSubtitle}>
            Inspect submitted credentials and private documents before approving Doctors or Labs.
          </p>
        </div>
      </div>

<<<<<<< HEAD
=======
      {actionMsg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {actionMsg}
        </div>
      )}

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className={styles.card}>
        <div className={styles.toolbar} style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div className={styles.btnGroup}>
            {(
              [
                { key: 'all', label: 'All History' },
                { key: 'pending', label: 'Pending' },
                { key: 'approved', label: 'Approved' },
                { key: 'rejected', label: 'Rejected' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`${styles.btn} ${statusFilter === tab.key ? styles.btnPrimary : ''}`}
                onClick={() => setStatusFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              className={styles.input}
              style={{ minWidth: '210px', padding: '0.48rem 0.8rem' }}
              placeholder="Search name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
<<<<<<< HEAD
              aria-label="Provider type"
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              className={styles.select}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | 'doctor' | 'lab')}
            >
              <option value="all">All Providers</option>
              <option value="doctor">Doctors Only</option>
              <option value="lab">Laboratories Only</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p>Loading provider approval records...</p>
        ) : items.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            No {statusFilter === 'all' ? '' : statusFilter} approval records found.
          </p>
        ) : (
<<<<<<< HEAD
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Approvals table">
=======
          <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name / Lab</th>
                  <th>Type</th>
                  <th>Contact</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Documents</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 700 }}>
                      {row.type === 'lab'
                        ? row.labProfile?.labName || row.user?.name
                        : row.user?.name}
                    </td>
                    <td>
                      <span
                        className={styles.pill}
                        style={
                          row.type === 'doctor'
                            ? { background: '#eef6f0', color: '#245437' }
                            : { background: '#ecfeff', color: '#0e7490' }
                        }
                      >
                        {row.type === 'doctor' ? 'Doctor' : 'Laboratory'}
                      </span>
                    </td>
                    <td>
                      <div>{row.user?.email}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {row.user?.mobile}
                      </div>
                    </td>
                    <td>
                      {row.type === 'lab'
                        ? row.labProfile?.city
                        : row.doctorProfile?.city}
                    </td>
                    <td>
                      <span
                        className={`${styles.pill} ${
                          row.status === 'approved'
                            ? styles.pillApproved
                            : row.status === 'pending'
                            ? styles.pillPending
                            : styles.pillRejected
                        }`}
                      >
                        {row.status === 'approved'
                          ? row.isVerified === false
                            ? 'Approved • Unverified'
                            : 'Approved • Verified'
                          : row.status}
                      </span>
                      {row.status === 'rejected' && row.rejectionReason && (
                        <div style={{ fontSize: '0.74rem', color: '#b91c1c', marginTop: '0.25rem', maxWidth: '200px' }}>
                          {row.rejectionReason}
                        </div>
                      )}
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {new Date(row.approvedAt || row.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          color: row.documents.length > 0 ? 'var(--primary-green-dark)' : 'var(--text-muted)',
                          background: row.documents.length > 0 ? '#eef6f0' : '#f1f5f9',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '9999px',
                        }}
                      >
                        {row.documents.length > 0 ? `${row.documents.length} file${row.documents.length > 1 ? 's' : ''}` : 'No files'}
                      </span>
                    </td>
                    <td>
                      <div className={styles.btnGroup} style={{ flexWrap: 'nowrap', gap: '0.35rem' }}>
                        <button
                          type="button"
                          className={styles.btn}
                          style={{ padding: '0.34rem 0.62rem', fontSize: '0.75rem', whiteSpace: 'nowrap' }}
                          onClick={() => setSelected(row)}
                        >
                          Inspect
                        </button>
                        {row.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              className={`${styles.btn} ${styles.btnPrimary}`}
                              style={{ padding: '0.34rem 0.65rem', fontSize: '0.75rem', whiteSpace: 'nowrap' }}
                              onClick={() => handleApprove(row.id, true)}
                              title="Approve as Verified (or click Inspect for Unverified option)"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              className={styles.btn}
                              style={{
                                padding: '0.34rem 0.62rem',
                                fontSize: '0.75rem',
                                whiteSpace: 'nowrap',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                borderColor: '#fecaca',
                              }}
                              onClick={() => {
                                setRejectTarget(row);
                                setRejectionReason('');
                              }}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Inspection Modal */}
      {selected && (
<<<<<<< HEAD
        <Dialog titleId="provider-inspection-title" onDismiss={() => setSelected(null)}>
          <div className={styles.modalBox}>
            <h2 id="provider-inspection-title" className={styles.cardTitle}>
=======
        <div className={styles.modalOverlay} onClick={() => setSelected(null)}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.cardTitle}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              Inspect {selected.type === 'doctor' ? 'Doctor' : 'Laboratory'} Application
            </h2>
            <p style={{ marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
              Applicant: <strong>{selected.user?.name}</strong> ({selected.user?.email} • {selected.user?.mobile})
            </p>

            {selected.type === 'doctor' && selected.doctorProfile && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', fontSize: '0.88rem', marginBottom: '1rem' }}>
                <div><strong>Department:</strong> {selected.doctorProfile.departmentName}</div>
                <div><strong>Qualification:</strong> {selected.doctorProfile.qualification}</div>
                <div><strong>Experience:</strong> {selected.doctorProfile.experience} yrs</div>
                <div><strong>Reg No:</strong> {selected.doctorProfile.regNo} ({selected.doctorProfile.regCouncil})</div>
                <div><strong>Clinic:</strong> {selected.doctorProfile.clinicName}</div>
                <div><strong>Fees:</strong> ₹{selected.doctorProfile.fees}</div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <strong>Address:</strong> {selected.doctorProfile.address}, {selected.doctorProfile.city}, {selected.doctorProfile.state} - {selected.doctorProfile.pincode}
                </div>
              </div>
            )}

            {selected.type === 'lab' && selected.labProfile && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', fontSize: '0.88rem', marginBottom: '1rem' }}>
                <div><strong>Lab Name:</strong> {selected.labProfile.labName}</div>
                <div><strong>Contact Person:</strong> {selected.labProfile.contactPerson}</div>
                <div><strong>License No:</strong> {selected.labProfile.licenseNo}</div>
                <div><strong>NABL No:</strong> {selected.labProfile.nablNo || 'N/A'}</div>
                <div><strong>Timings:</strong> {selected.labProfile.opensAt} - {selected.labProfile.closesAt}</div>
                <div><strong>Home Pickup:</strong> {selected.labProfile.homeCollection ? 'Yes' : 'No'}</div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <strong>Address:</strong> {selected.labProfile.address}, {selected.labProfile.city}, {selected.labProfile.state} - {selected.labProfile.pincode}
                </div>
              </div>
            )}

            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Submitted Verification Documents (Private)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
              {selected.documents.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-cream)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{doc.docType}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{doc.originalName}</div>
                  </div>
                  <a
                    href={`/api/admin/documents/${doc.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.btn}
                  >
                    Preview File ↗
                  </a>
                </div>
              ))}
            </div>

            <div className={styles.btnGroup}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => handleApprove(selected.id, true)}
              >
                Approve as Verified
              </button>
              <button
                type="button"
                className={styles.btn}
                style={{ borderColor: '#f59e0b', color: '#b45309' }}
                onClick={() => handleApprove(selected.id, false)}
              >
                Approve as Unverified
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={() => {
                  setRejectTarget(selected);
                  setRejectionReason('');
                }}
              >
                Reject Provider
              </button>
              <button type="button" className={styles.btn} onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
<<<<<<< HEAD
        </Dialog>
=======
        </div>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      )}

      {/* Rejection Reason Modal */}
      {rejectTarget && (
<<<<<<< HEAD
        <Dialog titleId="provider-rejection-title" onDismiss={() => setRejectTarget(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '460px' }}>
            <h2 id="provider-rejection-title" className={styles.cardTitle}>Reject Provider Application</h2>
=======
        <div className={styles.modalOverlay} onClick={() => setRejectTarget(null)}>
          <div className={styles.modalBox} style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.cardTitle}>Reject Provider Application</h2>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Provide a clear rejection reason (this will be shown to the provider if they attempt to log in).
            </p>
            <textarea
              className={styles.textarea}
              placeholder="e.g. Medical registration certificate is blurry or expired."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
            <div className={styles.btnGroup} style={{ marginTop: '1rem' }}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnDanger}`}
                disabled={!rejectionReason.trim()}
                onClick={handleReject}
              >
                Confirm Rejection
              </button>
              <button type="button" className={styles.btn} onClick={() => setRejectTarget(null)}>
                Cancel
              </button>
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

