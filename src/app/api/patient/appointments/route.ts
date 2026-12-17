import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { sendMail } from '@/lib/mailer';
import {
  AppointmentModel,
  DoctorProfileModel,
  NotificationModel,
  ProviderModel,
  UserModel,
} from '@/models/db';

const bookSchema = z.object({
  doctorId: z.string().min(1),
  date: z.string().min(4),
  time: z.string().min(2),
  notes: z.string().trim().optional().default(''),
});

const patchSchema = z.object({
  id: z.string().min(1),
  action: z.enum(['cancel', 'reschedule']),
  date: z.string().optional(),
  time: z.string().optional(),
});

export async function GET() {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const patientUser = await UserModel.findById(guard.user.userId).lean();
    const matchFilter =
      patientUser?.mobile
        ? {
            $or: [
              { patientId: guard.user.userId },
              { patientId: null, phoneNumber: patientUser.mobile },
            ],
          }
        : { patientId: guard.user.userId };

    const appointments = await AppointmentModel.find(matchFilter)
      .sort({ createdAt: -1 })
      .lean();

    const providers = await ProviderModel.find({
      _id: { $in: appointments.map((a) => a.doctorId) },
    }).lean();
    const users = await UserModel.find({
      _id: { $in: providers.map((p) => p.userId) },
    }).lean();
    const uMap = new Map(users.map((u) => [u._id.toString(), u.name]));
    const pMap = new Map(
      providers.map((p) => [
        p._id.toString(),
        { name: uMap.get(p.userId.toString()) || p.slug, slug: p.slug },
      ])
    );

    return ok(
      appointments.map((a) => {
        const doc = pMap.get(a.doctorId.toString());
        return {
          id: a._id.toString(),
          bookingId: a.bookingId,
          doctorId: a.doctorId.toString(),
          doctorName: doc?.name || 'Doctor',
          doctorSlug: doc?.slug || '',
          date: a.date,
          time: a.time,
          status: a.status,
          paymentStatus: a.paymentStatus,
          fees: a.fees,
        };
      })
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load appointments';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = bookSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const { doctorId, date, time, notes } = parsed.data;

    const provider = await ProviderModel.findOne({
      _id: doctorId,
      type: 'doctor',
      status: 'approved',
    });
    if (!provider) return fail('Selected doctor not found or not approved', 404);

    // Prevent double booking
    const conflict = await AppointmentModel.findOne({
      doctorId: provider._id,
      date,
      time,
      status: { $ne: 'cancelled' },
    });
    if (conflict) {
      return fail('This slot has just been booked. Please pick another time.', 409);
    }

    const [patientUser, docProfile] = await Promise.all([
      UserModel.findById(guard.user.userId).lean(),
      DoctorProfileModel.findOne({ providerId: provider._id }).lean(),
    ]);

    const bookingId = `DS-${Math.floor(100000 + Math.random() * 900000)}`;
    const appt = await AppointmentModel.create({
      bookingId,
      patientId: guard.user.userId,
      doctorId: provider._id,
      patientName: patientUser?.name || guard.user.name,
      phoneNumber: patientUser?.mobile || '',
      date,
      time,
      status: 'pending',
      paymentStatus: 'unpaid',
      fees: docProfile?.fees ?? 500,
      notes,
    });

    await NotificationModel.create({
      userId: provider.userId,
      message: `New appointment (${bookingId}) booked by ${patientUser?.name || guard.user.name} for ${date} at ${time}.`,
      isRead: false,
    });

    if (patientUser?.email) {
      await sendMail({
        to: patientUser.email,
        subject: `Appointment Booked (${bookingId}) — Doctor Setu`,
        html: `<p>Hi ${patientUser.name},</p><p>Your appointment (${bookingId}) is scheduled for ${date} at ${time}.</p>`,
      });
    }

    revalidateTag('appointments', 'max');
    revalidateTag('doctors', 'max');

    return ok(
      {
        id: appt._id.toString(),
        bookingId: appt.bookingId,
        fees: appt.fees,
        status: appt.status,
      },
      201
    );
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code: number }).code === 11000
    ) {
      return fail('This slot is already booked. Please choose another slot.', 409);
    }
    const message = error instanceof Error ? error.message : 'Booking failed';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const appt = await AppointmentModel.findOne({
      _id: parsed.data.id,
      patientId: guard.user.userId,
    });
    if (!appt) return fail('Appointment not found', 404);

    if (parsed.data.action === 'cancel') {
      appt.status = 'cancelled';
    } else if (parsed.data.action === 'reschedule') {
      if (!parsed.data.date || !parsed.data.time) {
        return fail('New date and time are required to reschedule', 400);
      }
      appt.date = parsed.data.date;
      appt.time = parsed.data.time;
      appt.status = 'pending';
    }

    await appt.save();
    revalidateTag('appointments', 'max');
    revalidateTag('doctors', 'max');

    return ok({ id: appt._id.toString(), status: appt.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update appointment';
    return fail(message, 500);
  }
}
