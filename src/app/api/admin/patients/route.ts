import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { UserModel } from '@/models/db';

const togglePatientSchema = z.object({
  id: z.string().min(1),
  isActive: z.boolean(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const patients = await UserModel.find({ role: 'patient' })
      .sort({ createdAt: -1 })
      .lean();

    return ok(
      patients.map((p) => ({
        id: p._id.toString(),
        name: p.name,
        email: p.email,
        mobile: p.mobile,
        isActive: p.isActive,
        createdAt: p.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch patients';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = togglePatientSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await UserModel.findOne({ _id: parsed.data.id, role: 'patient' }).lean();
    if (!existing) return fail('Patient not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const updated = await UserModel.findOneAndUpdate(
      { _id: parsed.data.id, role: 'patient' },
      { $set: { isActive: parsed.data.isActive } },
      { new: true }
    );
    if (!updated) return fail('Patient not found', 404);

<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_PATIENT',
      module: 'Patients',
      targetId: updated._id.toString(),
      summary: `Patient "${updated.name}": isActive "${existing.isActive}" → "${updated.isActive}"`,
      details: { isActive: updated.isActive },
    });

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ id: updated._id.toString(), isActive: updated.isActive });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update patient';
    return fail(message, 500);
  }
}

