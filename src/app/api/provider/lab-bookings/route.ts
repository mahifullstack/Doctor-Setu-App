import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import {
  LabBookingModel,
  LabTestModel,
  NotificationModel,
  UserModel,
} from '@/models/db';

const patchBookingSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['booked', 'sample_collected', 'processing', 'report_ready']),
});

export async function GET() {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const bookings = await LabBookingModel.find({ labId: guard.provider._id })
      .sort({ createdAt: -1 })
      .lean();

    const patientIds = bookings
      .map((b) => b.patientId)
      .filter((id): id is NonNullable<typeof id> => Boolean(id));
    const [patients, tests] = await Promise.all([
      UserModel.find({ _id: { $in: patientIds } }).lean(),
      LabTestModel.find({ labId: guard.provider._id }).lean(),
    ]);

    const pMap = new Map(patients.map((p) => [p._id.toString(), p]));
    const tMap = new Map(tests.map((t) => [t._id.toString(), t.name]));

    return ok(
      bookings.map((b) => {
        const p = b.patientId ? pMap.get(b.patientId.toString()) : undefined;
        return {
          id: b._id.toString(),
          bookingId: b.bookingId,
          patientName: b.patientName || p?.name || 'Patient',
          patientMobile: b.patientMobile || p?.mobile || '',
          tests: b.testIds.map((tid) => tMap.get(tid.toString()) || 'Test'),
          date: b.date,
          collectionType: b.collectionType,
          address: b.address || '',
          status: b.status,
          reportFile: b.reportFile || '',
          totalAmount: b.totalAmount || 0,
        };
      })
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load lab bookings';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = patchBookingSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const booking = await LabBookingModel.findOneAndUpdate(
      { _id: parsed.data.id, labId: guard.provider._id },
      { $set: { status: parsed.data.status } },
      { new: true }
    );
    if (!booking) return fail('Booking not found', 404);

    if (booking.patientId) {
      await NotificationModel.create({
        userId: booking.patientId,
        message: `Your lab booking (${booking.bookingId}) status is now "${booking.status.replace('_', ' ')}".`,
        isRead: false,
      });
    }

    return ok({ id: booking._id.toString(), status: booking.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update booking';
    return fail(message, 500);
  }
}

