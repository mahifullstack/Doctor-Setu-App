import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
    const prevStatus = provider.status;
    const prevVerified = provider.isVerified;
    const changeList: string[] = [];
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    if (status === 'rejected' && !rejectionReason) {
      return fail('Rejection reason is required when rejecting a provider', 400);
    }

    if (typeof isVerified === 'boolean') {
<<<<<<< HEAD
      if (prevVerified !== isVerified) {
        changeList.push(`isVerified: "${prevVerified}" → "${isVerified}"`);
      }
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      provider.isVerified = isVerified;
    }

    if (status) {
<<<<<<< HEAD
      if (prevStatus !== status) {
        changeList.push(`status: "${prevStatus}" → "${status}"`);
      }
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
      const prevDoc = await DoctorProfileModel.findOne({ providerId: provider._id }).lean();
      const update: Record<string, unknown> = {};
      if (fees !== undefined) {
        if (prevDoc && prevDoc.fees !== fees) changeList.push(`fees: "${prevDoc.fees}" → "${fees}"`);
        update.fees = fees;
      }
      if (city) {
        if (prevDoc && prevDoc.city !== city) changeList.push(`city: "${prevDoc.city}" → "${city}"`);
        update.city = city;
      }
      if (clinicName) {
        if (prevDoc && prevDoc.clinicName !== clinicName) changeList.push(`clinicName: "${prevDoc.clinicName}" → "${clinicName}"`);
        update.clinicName = clinicName;
      }
=======
      const update: Record<string, unknown> = {};
      if (fees !== undefined) update.fees = fees;
      if (city) update.city = city;
      if (clinicName) update.clinicName = clinicName;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      await DoctorProfileModel.updateOne({ providerId: provider._id }, { $set: update });
    }

    if (provider.type === 'lab' && (city || labName)) {
<<<<<<< HEAD
      const prevLab = await LabProfileModel.findOne({ providerId: provider._id }).lean();
      const update: Record<string, unknown> = {};
      if (city) {
        if (prevLab && prevLab.city !== city) changeList.push(`city: "${prevLab.city}" → "${city}"`);
        update.city = city;
      }
      if (labName) {
        if (prevLab && prevLab.labName !== labName) changeList.push(`labName: "${prevLab.labName}" → "${labName}"`);
        update.labName = labName;
      }
      await LabProfileModel.updateOne({ providerId: provider._id }, { $set: update });
    }

    const panelModule =
      status && (prevStatus === 'pending' || status === 'approved' || status === 'rejected')
        ? 'Approval Requests'
        : provider.type === 'doctor'
          ? 'Doctors'
          : 'Laboratories';

    revalidatePublicSite();
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_PROVIDER',
      module: panelModule,
      targetId: provider._id.toString(),
      summary:
        changeList.length > 0
          ? `Updated ${provider.type} (${provider.slug}): ${changeList.join(', ')}`
          : `Updated ${provider.type} (${provider.slug})`,
      details: { type: provider.type, status, isVerified, fees, city, clinicName, labName },
    });
=======
      const update: Record<string, unknown> = {};
      if (city) update.city = city;
      if (labName) update.labName = labName;
      await LabProfileModel.updateOne({ providerId: provider._id }, { $set: update });
    }

    revalidatePublicSite();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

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
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'DELETE_PROVIDER',
      module: provider.type === 'doctor' ? 'Doctors' : 'Laboratories',
      targetId: id,
      summary: `Deleted ${provider.type} provider (${provider.slug})`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete provider';
    return fail(message, 500);
  }
}

