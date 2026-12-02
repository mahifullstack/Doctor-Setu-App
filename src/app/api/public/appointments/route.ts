import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { AppointmentModel, DoctorProfileModel, ProviderModel } from '@/models/db';

const createAppointmentSchema = z.object({
  doctorId: z.string().trim().min(1, 'Doctor is required'),
  patientName: z.string().trim().min(2, 'Patient name is required'),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  appointmentDate: z.string().trim().min(4, 'Appointment date is required'),
  timeSlot: z.string().trim().min(2, 'Time slot is required'),
  notes: z.string().trim().optional().default(''),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createAppointmentSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();

    const { doctorId, patientName, phoneNumber, appointmentDate, timeSlot, notes } =
      parsed.data;

    const provider = await ProviderModel.findOne({
      _id: doctorId,
      type: 'doctor',
      status: 'approved',
    });

    if (!provider) {
      return fail('Selected doctor is not available', 404);
    }

    const profile = await DoctorProfileModel.findOne({ providerId: provider._id }).lean();
    const session = await getCurrentUser();

    const bookingId = `DS-${Math.floor(100000 + Math.random() * 900000)}`;

    const appointment = await AppointmentModel.create({
      bookingId,
      patientId: session?.role === 'patient' ? session.userId : null,
      doctorId: provider._id,
      patientName,
      phoneNumber,
      date: appointmentDate,
      time: timeSlot,
      status: 'confirmed',
      paymentStatus: 'unpaid',
      fees: profile?.fees ?? 500,
      notes,
    });

    revalidateTag('appointments', 'max');
    revalidateTag('doctors', 'max');

    return ok(
      {
        bookingId: appointment.bookingId,
        status: appointment.status,
        message: `Congratulations ${patientName}! Your appointment has been successfully scheduled.`,
      },
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to book appointment';
    return fail(message, 500);
  }
}

