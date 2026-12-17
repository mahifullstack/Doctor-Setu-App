import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { ScheduleModel } from '@/models/db';

const scheduleItemSchema = z.object({
  day: z.enum([
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ]),
  startTime: z.string().min(4),
  endTime: z.string().min(4),
  slotDuration: z.coerce.number().min(5).max(120),
  isLeave: z.boolean(),
});

const putScheduleSchema = z.object({
  schedules: z.array(scheduleItemSchema).min(1),
});

export async function GET() {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const list = await ScheduleModel.find({ doctorId: guard.provider._id }).lean();
    return ok(
      list.map((s) => ({
        day: s.day,
        startTime: s.startTime,
        endTime: s.endTime,
        slotDuration: s.slotDuration,
        isLeave: s.isLeave,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load schedule';
    return fail(message, 500);
  }
}

export async function PUT(req: Request) {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = putScheduleSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    for (const item of parsed.data.schedules) {
      await ScheduleModel.updateOne(
        { doctorId: guard.provider._id, day: item.day },
        {
          $set: {
            startTime: item.startTime,
            endTime: item.endTime,
            slotDuration: item.slotDuration,
            isLeave: item.isLeave,
          },
        },
        { upsert: true }
      );
    }

    revalidateTag('doctors', 'max');
    return ok({ saved: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save schedule';
    return fail(message, 500);
  }
}

