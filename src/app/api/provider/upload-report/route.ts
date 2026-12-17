import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { savePrivateDocument } from '@/lib/private-storage';
import { LabBookingModel, NotificationModel } from '@/models/db';

export async function POST(req: Request) {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const formData = await req.formData();
    const bookingId = formData.get('bookingId');
    const file = formData.get('report');

    if (typeof bookingId !== 'string' || !bookingId) {
      return fail('bookingId is required', 400);
    }
    if (!(file instanceof File) || file.size === 0) {
      return fail('Report PDF/image file is required', 400);
    }

    await connectDB();
    const booking = await LabBookingModel.findOne({
      _id: bookingId,
      labId: guard.provider._id,
    });
    if (!booking) return fail('Lab booking not found', 404);

    const saved = await savePrivateDocument(file, 'lab-reports');
    booking.reportFile = saved.relativePath;
    booking.status = 'report_ready';
    await booking.save();

    if (booking.patientId) {
      await NotificationModel.create({
        userId: booking.patientId,
        message: `Your lab report for booking ${booking.bookingId} is ready to download!`,
        isRead: false,
      });
    }

    return ok({
      id: booking._id.toString(),
      status: booking.status,
      reportFile: booking.reportFile,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to upload report';
    return fail(message, 500);
  }
}

