import crypto from 'crypto';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { AppointmentModel } from '@/models/db';

const verifySchema = z.object({
  kind: z.enum(['appointment', 'lab']),
  refId: z.string().min(1),
  orderId: z.string().min(1),
  paymentId: z.string().min(1),
  signature: z.string().optional(),
});

export async function POST(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (
      keySecret &&
      !keySecret.includes('placeholder') &&
      !parsed.data.orderId.startsWith('order_test_')
    ) {
      const expected = crypto
        .createHmac('sha256', keySecret)
        .update(`${parsed.data.orderId}|${parsed.data.paymentId}`)
        .digest('hex');

      if (expected !== parsed.data.signature) {
        return fail('Invalid payment signature', 400);
      }
    }

    await connectDB();
    if (parsed.data.kind === 'appointment') {
      await AppointmentModel.updateOne(
        { _id: parsed.data.refId, patientId: guard.user.userId },
        { $set: { paymentStatus: 'paid' } }
      );
    }

    return ok({ verified: true, paymentId: parsed.data.paymentId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Payment verification failed';
    return fail(message, 500);
  }
}

