import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { PatientProfileModel, UserModel } from '@/models/db';

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).optional(),
  bloodGroup: z.string().trim().optional(),
  allergies: z.string().trim().optional(),
  address: z.string().trim().optional(),
  city: z.string().trim().optional(),
  pincode: z.string().trim().optional(),
});

export async function GET() {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const [user, profile] = await Promise.all([
      UserModel.findById(guard.user.userId).lean(),
      PatientProfileModel.findOne({ userId: guard.user.userId }).lean(),
    ]);

    return ok({
      name: user?.name || guard.user.name,
      email: user?.email || guard.user.email,
      mobile: user?.mobile || '',
      bloodGroup: profile?.bloodGroup || '',
      allergies: profile?.allergies || '',
      address: profile?.address || '',
      city: profile?.city || '',
      pincode: profile?.pincode || '',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load profile';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    if (parsed.data.name) {
      await UserModel.updateOne(
        { _id: guard.user.userId },
        { $set: { name: parsed.data.name } }
      );
    }

    await PatientProfileModel.updateOne(
      { userId: guard.user.userId },
      {
        $set: {
          bloodGroup: parsed.data.bloodGroup ?? '',
          allergies: parsed.data.allergies ?? '',
          address: parsed.data.address ?? '',
          city: parsed.data.city ?? '',
          pincode: parsed.data.pincode ?? '',
        },
      },
      { upsert: true }
    );

    return ok({ updated: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update profile';
    return fail(message, 500);
  }
}

