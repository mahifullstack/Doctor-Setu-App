import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { AppointmentModel, UserModel } from '@/models/db';

export async function GET() {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const appointments = await AppointmentModel.find({
      doctorId: guard.provider._id,
    })
      .sort({ createdAt: -1 })
      .lean();

    const patientIds = appointments
      .map((a) => a.patientId?.toString())
      .filter((id): id is string => Boolean(id));
    const users = await UserModel.find({ _id: { $in: patientIds } }).lean();
    const uMap = new Map(users.map((u) => [u._id.toString(), u]));

    const seen = new Map<
      string,
      {
        key: string;
        name: string;
        mobile: string;
        email: string;
        visits: number;
        lastDate: string;
      }
    >();

    for (const appt of appointments) {
      const pid = appt.patientId?.toString();
      const u = pid ? uMap.get(pid) : null;
      const key = pid || appt.phoneNumber || appt.patientName || appt._id.toString();
      const existing = seen.get(key);
      if (existing) {
        existing.visits += 1;
      } else {
        seen.set(key, {
          key,
          name: appt.patientName || u?.name || 'Patient',
          mobile: appt.phoneNumber || u?.mobile || '',
          email: u?.email || '',
          visits: 1,
          lastDate: appt.date,
        });
      }
    }

    return ok(Array.from(seen.values()));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load patients';
    return fail(message, 500);
  }
}

