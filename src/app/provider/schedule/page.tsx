'use client';

import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { useToast } from '@/context/ToastContext';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import styles from '@/views/panel/Panel.module.css';

const DAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

interface ScheduleRow {
  day: (typeof DAYS)[number];
  startTime: string;
  endTime: string;
  slotDuration: number;
  isLeave: boolean;
}

export default function ProviderSchedulePage() {
<<<<<<< HEAD
  const { showToast } = useToast();
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const [rows, setRows] = useState<ScheduleRow[]>(
    DAYS.map((day) => ({
      day,
      startTime: '09:30',
      endTime: '18:30',
      slotDuration: 15,
      isLeave: day === 'sunday',
    }))
  );
  const [forbidden, setForbidden] = useState(false);
<<<<<<< HEAD
=======
  const [msg, setMsg] = useState('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  useEffect(() => {
    fetch('/api/provider/schedule')
      .then((res) => {
        if (res.status === 403) {
          setForbidden(true);
          return null;
        }
        return res.json();
      })
      .then((json: { success: boolean; data: ScheduleRow[] | null } | null) => {
        if (json?.success && json.data && json.data.length > 0) {
          const map = new Map(json.data.map((d) => [d.day, d]));
          setRows((prev) => prev.map((r) => map.get(r.day) || r));
        }
      });
  }, []);

  const handleSave = async () => {
<<<<<<< HEAD
=======
    setMsg('');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const res = await fetch('/api/provider/schedule', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schedules: rows }),
    });
    const json = (await res.json()) as { success: boolean };
<<<<<<< HEAD
    if (json.success) showToast('Weekly schedule saved & live slots updated.', 'success');
    else showToast('Failed to save schedule.', 'error');
=======
    if (json.success) setMsg('Weekly schedule saved & live slots updated.');
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  };

  if (forbidden) {
    return <div className={styles.card}>403 Forbidden: Only Doctor providers can access schedules.</div>;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Schedule</h1>
          <p className={styles.pageSubtitle}>Configure weekly hours, slot duration, and leave/holiday days.</p>
        </div>
        <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleSave}>
          Save Schedule
        </button>
      </div>

<<<<<<< HEAD
      <div className={styles.card}>
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Schedule table">
=======
      {msg && (
        <div className={styles.card} style={{ background: 'var(--primary-green-light)', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
          {msg}
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.tableWrap}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Day</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Slot (mins)</th>
                <th>Leave / Holiday</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.day}>
                  <td style={{ fontWeight: 700, textTransform: 'capitalize' }}>{r.day}</td>
                  <td>
                    <input
                      type="time"
                      className={styles.input}
<<<<<<< HEAD
                      aria-label={`Start time for ${r.day}`}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      value={r.startTime}
                      disabled={r.isLeave}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, startTime: e.target.value } : item))
                        )
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="time"
                      className={styles.input}
<<<<<<< HEAD
                      aria-label={`End time for ${r.day}`}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      value={r.endTime}
                      disabled={r.isLeave}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, endTime: e.target.value } : item))
                        )
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={5}
                      max={120}
                      className={styles.input}
                      style={{ width: '90px' }}
<<<<<<< HEAD
                      aria-label={`Slot length in minutes for ${r.day}`}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      value={r.slotDuration}
                      disabled={r.isLeave}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, slotDuration: Number(e.target.value) } : item
                          )
                        )
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
<<<<<<< HEAD
                      aria-label={`Leave or holiday for ${r.day}`}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                      checked={r.isLeave}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, isLeave: e.target.checked } : item))
                        )
                      }
                    />{' '}
                    Leave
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

