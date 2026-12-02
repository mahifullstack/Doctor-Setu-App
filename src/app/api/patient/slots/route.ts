import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { getAvailableSlotsForDate } from '@/lib/slots';
import { AppointmentModel, ScheduleModel } from '@/models/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const doctorId = searchParams.get('doctorId');
    const date = searchParams.get('date');

    if (!doctorId || !date) {
      return fail('doctorId and date are required', 400);
    }

    await connectDB();
    const [schedules, appointments] = await Promise.all([
      ScheduleModel.find({ doctorId }).lean(),
      AppointmentModel.find({
        doctorId,
        date,
        status: { $ne: 'cancelled' },
      }).lean(),
    ]);

    const slots = getAvailableSlotsForDate(
      schedules.map((s) => ({
        day: s.day,
        startTime: s.startTime,
        endTime: s.endTime,
        slotDuration: s.slotDuration,
        isLeave: s.isLeave,
      })),
      appointments.map((a) => ({
        date: a.date,
        time: a.time,
        status: a.status,
      })),
      date
    );

    return ok({ slots });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load slots';
    return fail(message, 500);
  }
}

