'use client';

import { useCallback, useEffect, useState } from 'react';
import styles from '@/views/panel/Panel.module.css';

interface AuditLogRow {
  id: string;
  adminName: string;
  adminEmail: string;
  action: string;
  module: string;
  targetId: string;
  summary: string;
  details: Record<string, unknown> | null;
  createdAt: string;
}

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditLogRow[]>([]);
  const [modules, setModules] = useState<string[]>([]);
  const [moduleFilter, setModuleFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: searchQuery,
        module: moduleFilter,
        page: String(page),
        limit: '20',
      });
      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`);
      const json = (await res.json()) as {
        success: boolean;
        data: {
          logs: AuditLogRow[];
          modules: string[];
          total: number;
          totalPages: number;
        } | null;
      };
      if (json.success && json.data) {
        setLogs(json.data.logs);
        setModules(json.data.modules);
        setTotal(json.data.total);
        setTotalPages(json.data.totalPages);
      }
    } finally {
      setLoading(false);
    }
  }, [searchQuery, moduleFilter, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadLogs();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadLogs]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Super Admin Audit Logs</h1>
          <p className={styles.pageSubtitle}>
            Permanent, tamper-proof record of every administrative action performed in the Super Admin panel.
          </p>
        </div>
        <span className={`${styles.pill} ${styles.pillApproved}`}>
          🔒 Immutable • Read-Only
        </span>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 260px' }}
            placeholder="Search action, summary, admin email, or target ID..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
          <select
            aria-label="Audit module"
            className={styles.select}
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Modules</option>
            {modules.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {total} log{total === 1 ? '' : 's'}
          </span>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading audit logs...</p>
        ) : logs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No audit logs recorded yet.</p>
        ) : (
          <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Audit logs table">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Admin</th>
                  <th>Module</th>
                  <th>Action</th>
                  <th>Summary &amp; Target</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{log.adminName}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{log.adminEmail}</div>
                    </td>
                    <td>
                      <span className={`${styles.pill} ${styles.pillApproved}`}>{log.module}</span>
                    </td>
                    <td>
                      <code
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          background: '#f1f5f9',
                          padding: '0.18rem 0.45rem',
                          borderRadius: '6px',
                          color: '#0f172a',
                        }}
                      >
                        {log.action}
                      </code>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{log.summary}</div>
                      {log.targetId && (
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Target ID: {log.targetId}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className={styles.btnGroup} style={{ justifyContent: 'center', marginTop: '1rem' }}>
            <button
              type="button"
              className={styles.btn}
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ‹ Prev
            </button>
            <span style={{ alignSelf: 'center', fontSize: '0.85rem', fontWeight: 700 }}>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className={styles.btn}
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next ›
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
