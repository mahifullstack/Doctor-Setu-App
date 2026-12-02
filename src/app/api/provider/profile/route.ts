import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import {
  DoctorProfileModel,
  LabProfileModel,
  ProviderDocumentModel,
  UserModel,
} from '@/models/db';

const updateDoctorSchema = z.object({
  name: z.string().trim().min(2).optional(),
  mobile: z.string().trim().regex(/^[0-9]{10}$/, 'Mobile must be 10 digits').optional(),
  qualification: z.string().trim().optional(),
  experience: z.coerce.number().min(0).optional(),
  regNo: z.string().trim().optional(),
  regCouncil: z.string().trim().optional(),
  fees: z.coerce.number().min(0).optional(),
  bio: z.string().trim().optional(),
  clinicName: z.string().trim().min(2).optional(),
  address: z.string().trim().optional(),
  city: z.string().trim().min(2).optional(),
  state: z.string().trim().optional(),
  pincode: z.string().trim().optional(),
  consultType: z.enum(['online', 'offline', 'both']).optional(),
  languages: z.string().optional(),
  symptomTags: z.string().optional(),
});

const updateLabSchema = z.object({
  name: z.string().trim().min(2).optional(),
  mobile: z.string().trim().regex(/^[0-9]{10}$/, 'Mobile must be 10 digits').optional(),
  labName: z.string().trim().min(2).optional(),
  contactPerson: z.string().trim().min(2).optional(),
  licenseNo: z.string().trim().optional(),
  nablNo: z.string().trim().optional(),
  homeCollection: z.boolean().optional(),
  opensAt: z.string().trim().optional(),
  closesAt: z.string().trim().optional(),
  about: z.string().trim().optional(),
  address: z.string().trim().optional(),
  city: z.string().trim().optional(),
  state: z.string().trim().optional(),
  pincode: z.string().trim().optional(),
});

export async function GET() {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const { provider, user } = guard;

    const [dbUser, docs] = await Promise.all([
      UserModel.findById(user.userId).lean(),
      ProviderDocumentModel.find({ providerId: provider._id }).lean(),
    ]);

    const profile =
      provider.type === 'doctor'
        ? await DoctorProfileModel.findOne({ providerId: provider._id }).lean()
        : await LabProfileModel.findOne({ providerId: provider._id }).lean();

    return ok({
      type: provider.type,
      slug: provider.slug,
      user: dbUser ? { name: dbUser.name, email: dbUser.email, mobile: dbUser.mobile } : null,
      profile,
      documents: docs.map((d) => ({
        id: d._id.toString(),
        docType: d.docType,
        originalName: d.originalName || 'document',
        createdAt: d.createdAt,
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load profile';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const { provider } = guard;
    await connectDB();

    if (provider.type === 'doctor') {
      const parsed = updateDoctorSchema.safeParse(body);
      if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

      const { name, mobile, languages, symptomTags, ...profileFields } = parsed.data;
      if (name || mobile) {
        const userUpdate: Record<string, unknown> = {};
        if (name) userUpdate.name = name;
        if (mobile) userUpdate.mobile = mobile;
        await UserModel.updateOne({ _id: guard.user.userId }, { $set: userUpdate });
      }

      const update: Record<string, unknown> = { ...profileFields };
      if (typeof languages === 'string') {
        update.languages = languages
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      if (typeof symptomTags === 'string') {
        update.symptomTags = symptomTags
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }

      await DoctorProfileModel.updateOne({ providerId: provider._id }, { $set: update });
      revalidateTag('doctors', 'max');
      return ok({ updated: true });
    }

    const parsed = updateLabSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    const { name, mobile, ...labFields } = parsed.data;
    if (name || mobile) {
      const userUpdate: Record<string, unknown> = {};
      if (name) userUpdate.name = name;
      if (mobile) userUpdate.mobile = mobile;
      await UserModel.updateOne({ _id: guard.user.userId }, { $set: userUpdate });
    }

    await LabProfileModel.updateOne({ providerId: provider._id }, { $set: labFields });
    revalidateTag('labs', 'max');
    return ok({ updated: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update profile';
    return fail(message, 500);
  }
}

