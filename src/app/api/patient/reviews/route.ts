import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { ProviderModel, ReviewModel } from '@/models/db';

const reviewSchema = z.object({
  providerId: z.string().min(1),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().trim().min(3),
});

export async function GET() {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const [reviews, providers] = await Promise.all([
      ReviewModel.find({ patientId: guard.user.userId }).sort({ createdAt: -1 }).lean(),
      ProviderModel.find({ status: 'approved' }).lean(),
    ]);

    return ok({
      reviews: reviews.map((r) => ({
        id: r._id.toString(),
        providerId: r.providerId.toString(),
        rating: r.rating,
        comment: r.comment,
        isApproved: r.isApproved,
        createdAt: r.createdAt,
      })),
      providers: providers.map((p) => ({
        id: p._id.toString(),
        slug: p.slug,
        type: p.type,
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load reviews';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const created = await ReviewModel.create({
      patientId: guard.user.userId,
      providerId: parsed.data.providerId,
      rating: parsed.data.rating,
      comment: parsed.data.comment,
      isApproved: false,
    });

    return ok({ id: created._id.toString() }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to submit review';
    return fail(message, 500);
  }
}

