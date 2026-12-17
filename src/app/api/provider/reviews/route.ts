import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { ReviewModel, UserModel } from '@/models/db';

export async function GET() {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const reviews = await ReviewModel.find({ providerId: guard.provider._id })
      .sort({ createdAt: -1 })
      .lean();

    const patients = await UserModel.find({
      _id: { $in: reviews.map((r) => r.patientId) },
    }).lean();
    const pMap = new Map(patients.map((p) => [p._id.toString(), p.name]));

    return ok(
      reviews.map((r) => ({
        id: r._id.toString(),
        patientName: pMap.get(r.patientId.toString()) || 'Patient',
        rating: r.rating,
        comment: r.comment,
        isApproved: r.isApproved,
        createdAt: r.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load reviews';
    return fail(message, 500);
  }
}

