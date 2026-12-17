import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import {
  AppointmentModel,
  DoctorProfileModel,
  LabBookingModel,
  LabProfileModel,
  NotificationModel,
  ReviewModel,
} from '@/models/db';

export async function GET() {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const { provider, user } = guard;

    const [unreadNotifications, reviewsCount] = await Promise.all([
      NotificationModel.countDocuments({ userId: user.userId, isRead: false }),
      ReviewModel.countDocuments({ providerId: provider._id, isApproved: true }),
    ]);

    if (provider.type === 'doctor') {
      const [profile, appointments] = await Promise.all([
        DoctorProfileModel.findOne({ providerId: provider._id }).lean(),
        AppointmentModel.find({ doctorId: provider._id }).lean(),
      ]);

      const completedOrPaid = appointments.filter(
        (a) => a.status === 'completed' || a.paymentStatus === 'paid'
      );
      const earnings = completedOrPaid.reduce((sum, a) => sum + (a.fees || 0), 0);

      return ok({
        type: 'doctor',
        rating: profile?.rating ?? 4.8,
        reviewsCount,
        unreadNotifications,
        totalBookings: appointments.length,
        pendingBookings: appointments.filter((a) => a.status === 'pending').length,
        completedBookings: appointments.filter((a) => a.status === 'completed').length,
        earnings,
      });
    }

    const [labProfile, labBookings] = await Promise.all([
      LabProfileModel.findOne({ providerId: provider._id }).lean(),
      LabBookingModel.find({ labId: provider._id }).lean(),
    ]);

    const earnings = labBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

    return ok({
      type: 'lab',
      rating: labProfile?.rating ?? 4.8,
      reviewsCount,
      unreadNotifications,
      totalBookings: labBookings.length,
      pendingBookings: labBookings.filter((b) => b.status === 'booked').length,
      completedBookings: labBookings.filter((b) => b.status === 'report_ready').length,
      earnings,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load provider overview';
    return fail(message, 500);
  }
}

