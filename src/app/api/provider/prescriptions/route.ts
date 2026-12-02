import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import {
  AppointmentModel,
  NotificationModel,
  PrescriptionModel,
} from '@/models/db';

const createPrescriptionSchema = z.object({
  appointmentId: z.string().min(1),
  diagnosis: z.string().trim().min(2),
  medicines: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        dosage: z.string().trim().min(1),
        duration: z.string().trim().min(1),
      })
    )
    .min(1, 'At least one medicine is required'),
  notes: z.string().trim().optional().default(''),
});

export async function GET() {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const list = await PrescriptionModel.find({ doctorId: guard.provider._id })
      .sort({ createdAt: -1 })
      .lean();
    return ok(
      list.map((p) => ({
        id: p._id.toString(),
        appointmentId: p.appointmentId.toString(),
        patientName: p.patientName,
        diagnosis: p.diagnosis,
        medicines: p.medicines,
        notes: p.notes,
        createdAt: p.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load prescriptions';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requireProvider('doctor');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createPrescriptionSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const appt = await AppointmentModel.findOne({
      _id: parsed.data.appointmentId,
      doctorId: guard.provider._id,
    });
    if (!appt) return fail('Appointment not found', 404);

    const prescription = await PrescriptionModel.findOneAndUpdate(
      { appointmentId: appt._id },
      {
        $set: {
          appointmentId: appt._id,
          doctorId: guard.provider._id,
          patientId: appt.patientId || null,
          patientName: appt.patientName || 'Patient',
          diagnosis: parsed.data.diagnosis,
          medicines: parsed.data.medicines,
          notes: parsed.data.notes,
        },
      },
      { upsert: true, new: true }
    );

    appt.status = 'completed';
    await appt.save();

    if (appt.patientId) {
      await NotificationModel.create({
        userId: appt.patientId,
        message: `Dr. ${guard.user.name} issued your prescription for appointment ${appt.bookingId}.`,
        isRead: false,
      });
    }

    return ok({ id: prescription._id.toString() }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save prescription';
    return fail(message, 500);
  }
}

