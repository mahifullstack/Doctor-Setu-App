import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireAdmin } from '@/lib/admin-guard';
import {
  AppointmentModel,
  LabBookingModel,
  ProviderModel,
  UserModel,
} from '@/models/db';

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();

    const [
      totalDoctors,
      totalLabs,
      totalPatients,
      totalAppointments,
      totalLabBookings,
      pendingRequests,
      recentProviders,
      recentAppointments,
    ] = await Promise.all([
      ProviderModel.countDocuments({ type: 'doctor' }),
      ProviderModel.countDocuments({ type: 'lab' }),
      UserModel.countDocuments({ role: 'patient' }),
      AppointmentModel.countDocuments({}),
      LabBookingModel.countDocuments({}),
      ProviderModel.countDocuments({ status: 'pending' }),
      ProviderModel.find({})
        .sort({ createdAt: -1 })
        .limit(6)
        .populate('userId', 'name email mobile')
        .lean(),
      AppointmentModel.find({})
        .sort({ createdAt: -1 })
        .limit(20)
        .lean(),
    ]);

    const statusCounts = {
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };
    for (const appt of recentAppointments) {
      if (appt.status in statusCounts) {
        statusCounts[appt.status as keyof typeof statusCounts] += 1;
      }
    }

    return ok({
      counts: {
        doctors: totalDoctors,
        labs: totalLabs,
        patients: totalPatients,
        appointments: totalAppointments,
        labBookings: totalLabBookings,
        pendingRequests,
      },
      recentRegistrations: recentProviders.map((p) => {
        const u = p.userId as unknown as { name?: string; email?: string; mobile?: string } | null;
        return {
          id: p._id.toString(),
          name: u?.name || p.slug,
          email: u?.email || '',
          type: p.type,
          status: p.status,
          createdAt: p.createdAt,
        };
      }),
      appointmentChart: [
        { label: 'Pending', value: statusCounts.pending },
        { label: 'Confirmed', value: statusCounts.confirmed },
        { label: 'Completed', value: statusCounts.completed },
        { label: 'Cancelled', value: statusCounts.cancelled },
      ],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load overview';
    return fail(message, 500);
  }
}

