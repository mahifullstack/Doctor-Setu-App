import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { ProviderModel, ReviewModel, UserModel } from '@/models/db';

const reviewPatchSchema = z.object({
  id: z.string().min(1),
  isApproved: z.boolean(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const reviews = await ReviewModel.find({}).sort({ createdAt: -1 }).lean();

    const [patients, providers] = await Promise.all([
      UserModel.find({ _id: { $in: reviews.map((r) => r.patientId) } }).lean(),
      ProviderModel.find({ _id: { $in: reviews.map((r) => r.providerId) } }).lean(),
    ]);

    const patientMap = new Map(patients.map((p) => [p._id.toString(), p.name]));
    const providerMap = new Map(providers.map((p) => [p._id.toString(), p.slug]));

    return ok(
      reviews.map((r) => ({
        id: r._id.toString(),
        patientName: patientMap.get(r.patientId.toString()) || 'Patient',
        providerSlug: providerMap.get(r.providerId.toString()) || 'Provider',
        rating: r.rating,
        comment: r.comment,
        isApproved: r.isApproved,
        createdAt: r.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch reviews';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = reviewPatchSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await ReviewModel.findById(parsed.data.id).lean();
    if (!existing) return fail('Review not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const updated = await ReviewModel.findByIdAndUpdate(
      parsed.data.id,
      { $set: { isApproved: parsed.data.isApproved } },
      { new: true }
    );
    if (!updated) return fail('Review not found', 404);

    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_REVIEW',
      module: 'Reviews',
      targetId: updated._id.toString(),
      summary: `Review (${updated._id.toString()}): isApproved "${existing.isApproved}" → "${updated.isApproved}"`,
      details: { isApproved: updated.isApproved },
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ id: updated._id.toString(), isApproved: updated.isApproved });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update review';
    return fail(message, 500);
  }
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return fail('Review id is required', 400);

    await connectDB();
    await ReviewModel.findByIdAndDelete(id);
    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'DELETE_REVIEW',
      module: 'Reviews',
      targetId: id,
      summary: `Deleted review (${id})`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete review';
    return fail(message, 500);
  }
}

