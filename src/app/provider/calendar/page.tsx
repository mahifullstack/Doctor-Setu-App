'use client';

import { Dialog } from '@/views/components/Dialog/Dialog';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';
import calStyles from './Calendar.module.css';

interface ApptRow {
  id: string;
  bookingId: string;
  patientName: string;
  phoneNumber: string;
  date: string;
  time: string;
  status: string;
  paymentStatus?: string;
  fees: number;
  notes?: string;
}

interface CalendarCell {
  dateStr: string;
  day: number;
  inCurrentMonth: boolean;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatDateYMD(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, monthIndex, 0).getDate();

  const cells: CalendarCell[] = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevMonth = monthIndex === 0 ? 11 : monthIndex - 1;
    const prevYear = monthIndex === 0 ? year - 1 : year;
    cells.push({
      dateStr: formatDateYMD(prevYear, prevMonth, day),
      day,
      inCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      dateStr: formatDateYMD(year, monthIndex, day),
      day,
      inCurrentMonth: true,
    });
  }

  const remaining = (7 - (cells.length % 7)) % 7;
  for (let day = 1; day <= remaining; day++) {
    const nextMonth = monthIndex === 11 ? 0 : monthIndex + 1;
    const nextYear = monthIndex === 11 ? year + 1 : year;
    cells.push({
      dateStr: formatDateYMD(nextYear, nextMonth, day),
      day,
      inCurrentMonth: false,
    });
  }

  return cells;
}

function getStatusPillClass(status: string) {
  if (status === 'confirmed' || status === 'completed') return styles.pillApproved;
  if (status === 'pending') return styles.pillPending;
  return styles.pillRejected;
}

function getChipClass(status: string) {
  if (status === 'confirmed' || status === 'completed') return calStyles.chipConfirmed;
  if (status === 'pending') return calStyles.chipPending;
  return calStyles.chipCancelled;
}

export default function ProviderCalendarPage() {
  const { showToast } = useToast();
  const now = useMemo(() => new Date(), []);
  const todayStr = useMemo(
    () => formatDateYMD(now.getFullYear(), now.getMonth(), now.getDate()),
    [now]
  );

  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [rows, setRows] = useState<ApptRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/provider/appointments');
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      const json = (await res.json()) as { success: boolean; data: ApptRow[] | null };
      if (json.success && json.data) {
        setRows(json.data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateApptStatus = async (id: string, status: string) => {
    if (
      status === 'cancelled' &&
      !window.confirm('Are you sure you want to reject/cancel this appointment?')
    ) {
      return;
    }
    setUpdatingId(id);
    try {
      const res = await fetch('/api/provider/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (res.ok && json.success) {
        showToast(`Appointment ${status}.`, 'success');
        await load();
      } else {
        showToast(json.error || 'Failed to update appointment.', 'error');
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const apptsByDate = useMemo(() => {
    const map = new Map<string, ApptRow[]>();
    for (const r of rows) {
      const list = map.get(r.date) || [];
      list.push(r);
      map.set(r.date, list);
    }
    for (const [key, list] of map.entries()) {
      list.sort((a, b) => a.time.localeCompare(b.time));
      map.set(key, list);
    }
    return map;
  }, [rows]);

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
  const monthStats = useMemo(() => {
    let total = 0;
    let active = 0;
    let pending = 0;
    let completed = 0;
    for (const r of rows) {
      if (!r.date.startsWith(monthPrefix)) continue;
      total += 1;
      if (r.status === 'pending') pending += 1;
      if (r.status === 'completed') completed += 1;
      if (r.status !== 'cancelled') active += 1;
    }
    return { total, active, pending, completed };
  }, [rows, monthPrefix]);

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const selectedDayAppointments = useMemo(() => {
    if (!selectedDate) return [];
    return apptsByDate.get(selectedDate) || [];
  }, [apptsByDate, selectedDate]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  };

  if (forbidden) {
    return <div className={styles.card}>403 Forbidden: Only Doctor providers can access the calendar.</div>;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Appointment Calendar</h1>
          <p className={styles.pageSubtitle}>
            View monthly appointments at a glance and click any date to inspect all bookings for that day.
          </p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={calStyles.calendarControls}>
          <div className={calStyles.navBtns}>
            <button type="button" className={styles.btn} onClick={goPrevMonth} aria-label="Previous month">
              ‹ Prev
            </button>
            <h2 className={calStyles.monthTitle} style={{ textAlign: 'center' }}>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </h2>
            <button type="button" className={styles.btn} onClick={goNextMonth} aria-label="Next month">
              Next ›
            </button>
            <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={goToday}>
              Today
            </button>
          </div>

          <div className={calStyles.monthSummary}>
            <span className={`${styles.pill} ${styles.pillApproved}`}>
              {monthStats.active} Active
            </span>
            <span className={`${styles.pill} ${styles.pillPending}`}>
              {monthStats.pending} Pending
            </span>
            <span className={styles.pill} style={{ background: '#f1f5f9', color: 'var(--text-main)' }}>
              {monthStats.completed} Completed ({monthStats.total} Total)
            </span>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading calendar...</p>
        ) : (
          <>
            <div className={calStyles.weekdays}>
              {WEEKDAYS.map((dayName) => (
                <div key={dayName} className={calStyles.weekdayCell}>
                  {dayName}
                </div>
              ))}
            </div>

            <div className={calStyles.grid}>
              {cells.map((cell) => {
                const dayAppts = apptsByDate.get(cell.dateStr) || [];
                const activeCount = dayAppts.filter((a) => a.status !== 'cancelled').length;
                const isToday = cell.dateStr === todayStr;
                const isSelected = cell.dateStr === selectedDate;

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    onClick={() => setSelectedDate(cell.dateStr)}
                    className={[
                      calStyles.dayCell,
                      !cell.inCurrentMonth ? calStyles.dayCellMuted : '',
                      isToday ? calStyles.dayCellToday : '',
                      isSelected ? calStyles.dayCellSelected : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className={calStyles.dayTop}>
                      <span className={calStyles.dayNumber}>{cell.day}</span>
                      {dayAppts.length > 0 ? (
                        <span className={calStyles.countBadge}>
                          {activeCount > 0 ? `${activeCount} appt${activeCount > 1 ? 's' : ''}` : `${dayAppts.length} cancelled`}
                        </span>
                      ) : isToday ? (
                        <span className={calStyles.todayBadge}>Today</span>
                      ) : null}
                    </div>

                    {dayAppts.length > 0 && (
                      <div className={calStyles.previewList}>
                        {dayAppts.slice(0, 2).map((appt) => (
                          <div
                            key={appt.id}
                            className={`${calStyles.previewChip} ${getChipClass(appt.status)}`}
                            title={`${appt.time} - ${appt.patientName} (${appt.status})`}
                          >
                            {appt.time} · {appt.patientName}
                          </div>
                        ))}
                        {dayAppts.length > 2 && (
                          <div className={calStyles.moreText}>+{dayAppts.length - 2} more</div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {selectedDate && (
        <Dialog titleId="appointment-date-title" onDismiss={() => setSelectedDate(null)}>
          <div className={styles.modalBox}>
            <div className={calStyles.modalHeader}>
              <div>
                <h2 id="appointment-date-title" className={styles.cardTitle} style={{ marginBottom: '0.2rem' }}>
                  Appointments on {selectedDate}
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0 }}>
                  {selectedDayAppointments.length} appointment{selectedDayAppointments.length === 1 ? '' : 's'} scheduled
                </p>
              </div>
              <button type="button" className={styles.btn} onClick={() => setSelectedDate(null)}>
                Close
              </button>
            </div>

            {selectedDayAppointments.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                No appointments scheduled on {selectedDate}.
              </p>
            ) : (
              <div className={calStyles.dayList}>
                {selectedDayAppointments.map((appt) => (
                  <div key={appt.id} className={calStyles.dayApptCard}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.95rem' }}>{appt.time}</strong>
                        <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{appt.patientName}</span>
                        <span className={`${styles.pill} ${getStatusPillClass(appt.status)}`}>
                          {appt.status}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                        Booking: <strong>{appt.bookingId}</strong>
                        {appt.phoneNumber ? ` • ${appt.phoneNumber}` : ''}
                        {` • ₹${appt.fees}`}
                        {appt.paymentStatus ? ` (${appt.paymentStatus})` : ''}
                      </div>
                      {appt.notes && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.3rem' }}>
                          Note: {appt.notes}
                        </div>
                      )}
                    </div>

                    {appt.status !== 'completed' && appt.status !== 'cancelled' && (
                      <div className={styles.btnGroup}>
                        {appt.status === 'pending' && (
                          <button
                            type="button"
                            disabled={updatingId === appt.id}
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            style={{ padding: '0.32rem 0.65rem', fontSize: '0.78rem' }}
                            onClick={() => updateApptStatus(appt.id, 'confirmed')}
                          >
                            Accept
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={updatingId === appt.id}
                          className={`${styles.btn} ${styles.btnPrimary}`}
                          style={{ padding: '0.32rem 0.65rem', fontSize: '0.78rem' }}
                          onClick={() => updateApptStatus(appt.id, 'completed')}
                        >
                          Complete
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === appt.id}
                          className={`${styles.btn} ${styles.btnDanger}`}
                          style={{ padding: '0.32rem 0.65rem', fontSize: '0.78rem' }}
                          onClick={() => updateApptStatus(appt.id, 'cancelled')}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Dialog>
      )}
    </div>
  );
}
