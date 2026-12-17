<<<<<<< HEAD
import mongoose from 'mongoose';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
<<<<<<< HEAD
import {
  AppointmentModel,
  LabBookingModel,
  LabProfileModel,
  ProviderModel,
  ReviewModel,
  UserModel,
} from '@/models/db';
=======
import { ProviderModel, ReviewModel } from '@/models/db';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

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
<<<<<<< HEAD
    const [reviews, completedDoctorIds, completedLabIds] = await Promise.all([
      ReviewModel.find({ patientId: guard.user.userId }).sort({ createdAt: -1 }).lean(),
      AppointmentModel.find({
        patientId: guard.user.userId,
        status: 'completed',
      }).distinct('doctorId'),
      LabBookingModel.find({
        patientId: guard.user.userId,
        status: 'report_ready',
      }).distinct('labId'),
    ]);

    const eligibleIds = [...completedDoctorIds, ...completedLabIds];
    const providers =
      eligibleIds.length > 0
        ? await ProviderModel.find({
            _id: { $in: eligibleIds },
            status: 'approved',
          }).lean()
        : [];

    const [users, labProfiles] =
      providers.length > 0
        ? await Promise.all([
            UserModel.find({ _id: { $in: providers.map((p) => p.userId) } })
              .select('name')
              .lean(),
            LabProfileModel.find({ providerId: { $in: providers.map((p) => p._id) } })
              .select('providerId labName')
              .lean(),
          ])
        : [[], []];

    const userMap = new Map(users.map((u) => [u._id.toString(), u.name]));
    const labNameMap = new Map(labProfiles.map((l) => [l.providerId.toString(), l.labName]));

=======
    const [reviews, providers] = await Promise.all([
      ReviewModel.find({ patientId: guard.user.userId }).sort({ createdAt: -1 }).lean(),
      ProviderModel.find({ status: 'approved' }).lean(),
    ]);

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({
      reviews: reviews.map((r) => ({
        id: r._id.toString(),
        providerId: r.providerId.toString(),
        rating: r.rating,
        comment: r.comment,
        isApproved: r.isApproved,
        createdAt: r.createdAt,
      })),
<<<<<<< HEAD
      providers: providers.map((p) => {
        const pid = p._id.toString();
        const name =
          p.type === 'lab'
            ? labNameMap.get(pid) || p.slug
            : userMap.get(p.userId.toString()) || p.slug;
        return {
          id: pid,
          name,
          slug: p.slug,
          type: p.type,
        };
      }),
=======
      providers: providers.map((p) => ({
        id: p._id.toString(),
        slug: p.slug,
        type: p.type,
      })),
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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

<<<<<<< HEAD
    if (!mongoose.Types.ObjectId.isValid(parsed.data.providerId)) {
      return fail('Invalid provider id', 400);
    }

    await connectDB();

    const [hasCompletedAppt, hasCompletedLab] = await Promise.all([
      AppointmentModel.exists({
        patientId: guard.user.userId,
        doctorId: parsed.data.providerId,
        status: 'completed',
      }),
      LabBookingModel.exists({
        patientId: guard.user.userId,
        labId: parsed.data.providerId,
        status: 'report_ready',
      }),
    ]);

    if (!hasCompletedAppt && !hasCompletedLab) {
      return fail(
        'You can only submit a review for a doctor or lab after your appointment or lab test is completed.',
        403
      );
    }

=======
    await connectDB();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
=======

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
