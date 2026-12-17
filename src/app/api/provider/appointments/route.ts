import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { AppointmentModel, NotificationModel, UserModel } from '@/models/db';

const patchApptSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']).optional(),
  date: z.string().optional(),
  time: z.string().optional(),
});

export async function GET() {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const appointments = await AppointmentModel.find({
      doctorId: guard.provider._id,
    })
      .sort({ createdAt: -1 })
      .lean();

    const patientIds = appointments
      .map((a) => a.patientId)
      .filter((id): id is NonNullable<typeof id> => Boolean(id));
    const users = await UserModel.find({ _id: { $in: patientIds } }).lean();
    const uMap = new Map(users.map((u) => [u._id.toString(), u]));

    return ok(
      appointments.map((a) => {
        const u = a.patientId ? uMap.get(a.patientId.toString()) : null;
        return {
          id: a._id.toString(),
          bookingId: a.bookingId,
          patientId: a.patientId ? a.patientId.toString() : null,
          patientName: a.patientName || u?.name || 'Patient',
          phoneNumber: a.phoneNumber || u?.mobile || '',
          date: a.date,
          time: a.time,
          status: a.status,
          paymentStatus: a.paymentStatus,
          fees: a.fees,
          notes: a.notes || '',
        };
      })
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load appointments';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = patchApptSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const appt = await AppointmentModel.findOne({
      _id: parsed.data.id,
      doctorId: guard.provider._id,
    });
    if (!appt) return fail('Appointment not found', 404);

    if (parsed.data.status) appt.status = parsed.data.status;
    if (parsed.data.date) appt.date = parsed.data.date;
    if (parsed.data.time) appt.time = parsed.data.time;
    await appt.save();

    if (appt.patientId) {
      await NotificationModel.create({
        userId: appt.patientId,
        message: `Your appointment (${appt.bookingId}) on ${appt.date} at ${appt.time} is now ${appt.status}.`,
        isRead: false,
      });
    }

    revalidateTag('appointments', 'max');
    revalidateTag('doctors', 'max');

    return ok({
      id: appt._id.toString(),
      status: appt.status,
      date: appt.date,
      time: appt.time,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update appointment';
    return fail(message, 500);
  }
}

