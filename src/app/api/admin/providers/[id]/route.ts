import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
import { sendMail } from '@/lib/mailer';
import {
  DoctorProfileModel,
  LabProfileModel,
  NotificationModel,
  ProviderDocumentModel,
  ProviderModel,
  UserModel,
} from '@/models/db';

const updateProviderSchema = z.object({
  status: z.enum(['pending', 'approved', 'rejected', 'suspended']).optional(),
  isVerified: z.boolean().optional(),
  rejectionReason: z.string().trim().optional(),
  fees: z.coerce.number().min(0).optional(),
  city: z.string().trim().optional(),
  clinicName: z.string().trim().optional(),
  labName: z.string().trim().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProviderSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();

    const provider = await ProviderModel.findById(id);
    if (!provider) {
      return fail('Provider not found', 404);
    }

    const { status, isVerified, rejectionReason, fees, city, clinicName, labName } = parsed.data;

    if (status === 'rejected' && !rejectionReason) {
      return fail('Rejection reason is required when rejecting a provider', 400);
    }

    if (typeof isVerified === 'boolean') {
      provider.isVerified = isVerified;
    }

    if (status) {
      provider.status = status;
      if (status === 'approved') {
        provider.approvedAt = new Date();
        provider.rejectionReason = '';
      } else if (status === 'rejected') {
        provider.rejectionReason = rejectionReason || '';
      }
    }

    if (status || typeof isVerified === 'boolean') {
      await provider.save();
    }

    if (status) {

      const notifMsg =
        status === 'approved'
          ? 'Congratulations! Your Doctor Setu provider account has been approved.'
          : status === 'rejected'
          ? `Your provider application was rejected. Reason: ${rejectionReason}`
          : `Your provider account status changed to ${status}.`;

      await NotificationModel.create({
        userId: provider.userId,
        message: notifMsg,
        isRead: false,
      });

      const provUser = await UserModel.findById(provider.userId).lean();
      if (provUser?.email) {
        await sendMail({
          to: provUser.email,
          subject: `Doctor Setu Provider Status: ${status.toUpperCase()}`,
          html: `<p>Hi ${provUser.name},</p><p>${notifMsg}</p>`,
        });
      }
    }

    if (provider.type === 'doctor' && (fees !== undefined || city || clinicName)) {
      const update: Record<string, unknown> = {};
      if (fees !== undefined) update.fees = fees;
      if (city) update.city = city;
      if (clinicName) update.clinicName = clinicName;
      await DoctorProfileModel.updateOne({ providerId: provider._id }, { $set: update });
    }

    if (provider.type === 'lab' && (city || labName)) {
      const update: Record<string, unknown> = {};
      if (city) update.city = city;
      if (labName) update.labName = labName;
      await LabProfileModel.updateOne({ providerId: provider._id }, { $set: update });
    }

    revalidatePublicSite();

    return ok({
      id: provider._id.toString(),
      status: provider.status,
      rejectionReason: provider.rejectionReason,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update provider';
    return fail(message, 500);
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { id } = await context.params;
    await connectDB();

    const provider = await ProviderModel.findById(id);
    if (!provider) {
      return fail('Provider not found', 404);
    }

    await Promise.all([
      DoctorProfileModel.deleteOne({ providerId: provider._id }),
      LabProfileModel.deleteOne({ providerId: provider._id }),
      ProviderDocumentModel.deleteMany({ providerId: provider._id }),
      UserModel.deleteOne({ _id: provider.userId }),
      ProviderModel.deleteOne({ _id: provider._id }),
    ]);

    revalidatePublicSite();

    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete provider';
    return fail(message, 500);
  }
}

