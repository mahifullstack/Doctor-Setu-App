import type { DayOfWeek } from '@/models/db/Schedule';

export interface ScheduleInput {
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isLeave: boolean;
}

export interface BookedSlotInput {
  date: string;
  time: string;
  status: string;
}

const JS_DAY_TO_ENUM: DayOfWeek[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

function toMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

function format12Hour(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

function formatDateYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generates available time slot strings (e.g. "10:00 AM") for a specific date.
 */
export function getAvailableSlotsForDate(
  schedules: ScheduleInput[],
  bookedAppointments: BookedSlotInput[],
  dateStr: string,
  now: Date = new Date()
): string[] {
  const targetDate = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(targetDate.getTime())) return [];

  const dayEnum = JS_DAY_TO_ENUM[targetDate.getDay()];
  const schedule = schedules.find((s) => s.day === dayEnum && !s.isLeave);
  if (!schedule) return [];

  const startMins = toMinutes(schedule.startTime);
  const endMins = toMinutes(schedule.endTime);
  const step = Math.max(5, schedule.slotDuration || 15);

  const bookedTimes = new Set(
    bookedAppointments
      .filter((a) => a.date === dateStr && a.status !== 'cancelled')
      .map((a) => a.time.trim().toLowerCase())
  );

  const isToday = dateStr === formatDateYMD(now);
  const currentMins = now.getHours() * 60 + now.getMinutes();

  const slots: string[] = [];
  for (let mins = startMins; mins + step <= endMins; mins += step) {
    if (isToday && mins <= currentMins + 15) continue;
    const label = format12Hour(mins);
    if (!bookedTimes.has(label.toLowerCase())) {
      slots.push(label);
    }
  }

  return slots;
}

/**
 * Calculates the next available slot label across the next 7 days.
 */
export function calculateNextAvailableSlot(
  schedules: ScheduleInput[],
  bookedAppointments: BookedSlotInput[]
): { availableToday: boolean; nextSlotLabel: string } {
  const now = new Date();

  for (let offset = 0; offset < 7; offset += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() + offset);
    const ymd = formatDateYMD(d);
    const slots = getAvailableSlotsForDate(schedules, bookedAppointments, ymd, now);

    if (slots.length > 0) {
      if (offset === 0) {
        return {
          availableToday: true,
          nextSlotLabel: `Today, ${slots[0]}`,
        };
      }
      if (offset === 1) {
        return {
          availableToday: false,
          nextSlotLabel: `Tomorrow, ${slots[0]}`,
        };
      }
      const dayShort = d.toLocaleDateString('en-US', { weekday: 'short' });
      return {
        availableToday: false,
        nextSlotLabel: `${dayShort}, ${slots[0]}`,
      };
    }
  }

  return {
    availableToday: false,
    nextSlotLabel: 'By Appointment',
  };
}

