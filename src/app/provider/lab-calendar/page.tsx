'use client';

import { Dialog } from '@/views/components/Dialog/Dialog';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from '@/views/panel/Panel.module.css';
import calStyles from '@/app/provider/calendar/Calendar.module.css';

interface LabBookingRow {
  id: string;
  bookingId: string;
  patientName: string;
  patientMobile: string;
  tests: string[];
  date: string;
  collectionType: string;
  address: string;
  status: 'booked' | 'sample_collected' | 'processing' | 'report_ready';
  reportFile: string;
  totalAmount: number;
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

function getStatusPillClass(status: LabBookingRow['status']) {
  if (status === 'report_ready') return styles.pillApproved;
  return styles.pillPending;
}

function getChipClass(status: LabBookingRow['status']) {
  if (status === 'report_ready') return calStyles.chipConfirmed;
  return calStyles.chipPending;
}

function formatStatusLabel(status: LabBookingRow['status']) {
  return status.replace(/_/g, ' ');
}

export default function ProviderLabCalendarPage() {
  const { showToast } = useToast();
  const now = useMemo(() => new Date(), []);
  const todayStr = useMemo(
    () => formatDateYMD(now.getFullYear(), now.getMonth(), now.getDate()),
    [now]
  );

  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [rows, setRows] = useState<LabBookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/provider/lab-bookings');
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      const json = (await res.json()) as { success: boolean; data: LabBookingRow[] | null };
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

  const updateBookingStatus = async (id: string, status: LabBookingRow['status']) => {
    setUpdatingId(id);
    try {
      const res = await fetch('/api/provider/lab-bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (res.ok && json.success) {
        showToast(`Lab booking marked ${status.replace('_', ' ')}.`, 'success');
        await load();
      } else {
        showToast(json.error || 'Failed to update lab booking.', 'error');
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const bookingsByDate = useMemo(() => {
    const map = new Map<string, LabBookingRow[]>();
    for (const r of rows) {
      const list = map.get(r.date) || [];
      list.push(r);
      map.set(r.date, list);
    }
    return map;
  }, [rows]);

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
  const monthStats = useMemo(() => {
    let total = 0;
    let booked = 0;
    let inProgress = 0;
    let ready = 0;
    for (const r of rows) {
      if (!r.date.startsWith(monthPrefix)) continue;
      total += 1;
      if (r.status === 'booked') booked += 1;
      else if (r.status === 'sample_collected' || r.status === 'processing') inProgress += 1;
      else if (r.status === 'report_ready') ready += 1;
    }
    return { total, booked, inProgress, ready };
  }, [rows, monthPrefix]);

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const selectedDayBookings = useMemo(() => {
    if (!selectedDate) return [];
    return bookingsByDate.get(selectedDate) || [];
  }, [bookingsByDate, selectedDate]);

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
    return <div className={styles.card}>403 Forbidden: Only Lab providers can access the lab calendar.</div>;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Lab Test Calendar</h1>
          <p className={styles.pageSubtitle}>
            View monthly diagnostic test bookings at a glance and click any date to open all tests scheduled on that day.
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
            <span className={`${styles.pill} ${styles.pillPending}`}>
              {monthStats.booked} Booked
            </span>
            <span className={`${styles.pill} ${styles.pillPending}`}>
              {monthStats.inProgress} In Progress
            </span>
            <span className={`${styles.pill} ${styles.pillApproved}`}>
              {monthStats.ready} Report Ready ({monthStats.total} Total)
            </span>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading lab calendar...</p>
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
                const dayBookings = bookingsByDate.get(cell.dateStr) || [];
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
                      {dayBookings.length > 0 ? (
                        <span className={calStyles.countBadge}>
                          {dayBookings.length} test{dayBookings.length > 1 ? 's' : ''}
                        </span>
                      ) : isToday ? (
                        <span className={calStyles.todayBadge}>Today</span>
                      ) : null}
                    </div>

                    {dayBookings.length > 0 && (
                      <div className={calStyles.previewList}>
                        {dayBookings.slice(0, 2).map((b) => (
                          <div
                            key={b.id}
                            className={`${calStyles.previewChip} ${getChipClass(b.status)}`}
                            title={`${b.patientName} - ${b.tests.join(', ')} (${formatStatusLabel(b.status)})`}
                          >
                            {b.patientName} · {b.tests[0] || 'Lab Test'}
                          </div>
                        ))}
                        {dayBookings.length > 2 && (
                          <div className={calStyles.moreText}>+{dayBookings.length - 2} more</div>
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
        <Dialog titleId="lab-test-date-title" onDismiss={() => setSelectedDate(null)}>
          <div className={styles.modalBox}>
            <div className={calStyles.modalHeader}>
              <div>
                <h2 id="lab-test-date-title" className={styles.cardTitle} style={{ marginBottom: '0.2rem' }}>
                  Lab Tests on {selectedDate}
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0 }}>
                  {selectedDayBookings.length} test booking{selectedDayBookings.length === 1 ? '' : 's'} scheduled
                </p>
              </div>
              <button type="button" className={styles.btn} onClick={() => setSelectedDate(null)}>
                Close
              </button>
            </div>

            {selectedDayBookings.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                No lab tests scheduled on {selectedDate}.
              </p>
            ) : (
              <div className={calStyles.dayList}>
                {selectedDayBookings.map((b) => (
                  <div key={b.id} className={calStyles.dayApptCard}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.95rem' }}>{b.patientName}</strong>
                        <span className={`${styles.pill} ${getStatusPillClass(b.status)}`}>
                          {formatStatusLabel(b.status)}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--primary-green-dark)', marginTop: '0.25rem' }}>
                        Tests: {b.tests.join(', ')}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        Booking: <strong>{b.bookingId}</strong>
                        {b.patientMobile ? ` • ${b.patientMobile}` : ''}
                        {` • ${b.collectionType === 'home' ? 'Home Pickup' : 'Lab Visit'}`}
                        {` • ₹${b.totalAmount}`}
                      </div>
                      {b.address && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                          Address: {b.address}
                        </div>
                      )}
                    </div>

                    <div>
                      <select
                        className={styles.select}
                        disabled={updatingId === b.id}
                        value={b.status}
                        onChange={(e) =>
                          updateBookingStatus(b.id, e.target.value as LabBookingRow['status'])
                        }
                        aria-label={`Status for ${b.bookingId}`}
                      >
                        <option value="booked">Booked</option>
                        <option value="sample_collected">Sample Collected</option>
                        <option value="processing">Processing</option>
                        <option value="report_ready">Report Ready</option>
                      </select>
                    </div>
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
