import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction, buildFieldDiffs } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { AppointmentModel, ProviderModel, UserModel } from '@/models/db';

const updateApptSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']).optional(),
  paymentStatus: z.enum(['unpaid', 'paid', 'refunded']).optional(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const appointments = await AppointmentModel.find({})
      .sort({ createdAt: -1 })
      .lean();

    const providerIds = appointments.map((a) => a.doctorId);
    const providers = await ProviderModel.find({ _id: { $in: providerIds } }).lean();
    const userIds = providers.map((p) => p.userId);
    const users = await UserModel.find({ _id: { $in: userIds } }).lean();

    const userMap = new Map(users.map((u) => [u._id.toString(), u.name]));
    const docNameMap = new Map(
      providers.map((p) => [p._id.toString(), userMap.get(p.userId.toString()) || p.slug])
    );

    return ok(
      appointments.map((a) => ({
        id: a._id.toString(),
        bookingId: a.bookingId,
        patientName: a.patientName || 'Registered Patient',
        phoneNumber: a.phoneNumber || '',
        doctorName: docNameMap.get(a.doctorId.toString()) || 'Doctor',
        date: a.date,
        time: a.time,
        status: a.status,
        paymentStatus: a.paymentStatus,
        fees: a.fees,
        createdAt: a.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch appointments';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = updateApptSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await AppointmentModel.findById(parsed.data.id).lean();
    if (!existing) return fail('Appointment not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const update: Record<string, unknown> = {};
    if (parsed.data.status) update.status = parsed.data.status;
    if (parsed.data.paymentStatus) update.paymentStatus = parsed.data.paymentStatus;

    const updated = await AppointmentModel.findByIdAndUpdate(
      parsed.data.id,
      { $set: update },
      { new: true }
    );
    if (!updated) return fail('Appointment not found', 404);

<<<<<<< HEAD
    const diffs = buildFieldDiffs(
      existing as unknown as Record<string, unknown>,
      update,
      ['status', 'paymentStatus']
    );

    revalidatePublicSite();
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_APPOINTMENT',
      module: 'Appointments',
      targetId: updated._id.toString(),
      summary:
        diffs.length > 0
          ? `Appointment ${updated.bookingId}: ${diffs.join(', ')}`
          : `Updated appointment (${updated.bookingId})`,
      details: update,
    });
=======
    revalidatePublicSite();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({
      id: updated._id.toString(),
      status: updated.status,
      paymentStatus: updated.paymentStatus,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update appointment';
    return fail(message, 500);
  }
}

