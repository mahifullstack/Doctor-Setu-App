import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import {
  LabBookingModel,
  LabProfileModel,
  LabTestModel,
  UserModel,
} from '@/models/db';

const updateBookingSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['booked', 'sample_collected', 'processing', 'report_ready']),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const bookings = await LabBookingModel.find({}).sort({ createdAt: -1 }).lean();

    const patientIds = bookings
      .map((b) => b.patientId)
      .filter((id): id is NonNullable<typeof id> => Boolean(id));
    const [patients, labs, tests] = await Promise.all([
      UserModel.find({ _id: { $in: patientIds } }).lean(),
      LabProfileModel.find({ providerId: { $in: bookings.map((b) => b.labId) } }).lean(),
      LabTestModel.find({}).lean(),
    ]);

    const patientMap = new Map(patients.map((p) => [p._id.toString(), p]));
    const labMap = new Map(labs.map((l) => [l.providerId.toString(), l.labName]));
    const testMap = new Map(tests.map((t) => [t._id.toString(), t.name]));

    return ok(
      bookings.map((b) => {
        const patient = b.patientId ? patientMap.get(b.patientId.toString()) : undefined;
        return {
          id: b._id.toString(),
          bookingId: b.bookingId,
          patientName: b.patientName || patient?.name || 'Patient',
          patientMobile: b.patientMobile || patient?.mobile || '',
          labName: labMap.get(b.labId.toString()) || 'Diagnostic Lab',
          tests: b.testIds.map((tid) => testMap.get(tid.toString()) || 'Lab Test'),
          date: b.date,
          collectionType: b.collectionType,
          status: b.status,
          totalAmount: b.totalAmount || 0,
        };
      })
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch lab bookings';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = updateBookingSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await LabBookingModel.findById(parsed.data.id).lean();
    if (!existing) return fail('Lab booking not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const updated = await LabBookingModel.findByIdAndUpdate(
      parsed.data.id,
      { $set: { status: parsed.data.status } },
      { new: true }
    );
    if (!updated) return fail('Lab booking not found', 404);

<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_LAB_BOOKING',
      module: 'Lab Bookings',
      targetId: updated._id.toString(),
      summary: `Lab booking ${updated.bookingId}: status "${existing.status}" → "${updated.status}"`,
      details: { status: updated.status },
    });

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ id: updated._id.toString(), status: updated.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update lab booking';
    return fail(message, 500);
  }
}

