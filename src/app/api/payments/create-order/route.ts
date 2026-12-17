import Razorpay from 'razorpay';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { AppointmentModel, LabBookingModel } from '@/models/db';

const createOrderSchema = z.object({
  kind: z.enum(['appointment', 'lab']),
  refId: z.string().min(1),
});

export async function POST(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    let amountInr = 0;

    if (parsed.data.kind === 'appointment') {
      const appt = await AppointmentModel.findOne({
        _id: parsed.data.refId,
        patientId: guard.user.userId,
      }).lean();
      if (!appt) return fail('Appointment not found', 404);
      amountInr = appt.fees;
    } else {
      const booking = await LabBookingModel.findOne({
        _id: parsed.data.refId,
        patientId: guard.user.userId,
      }).lean();
      if (!booking) return fail('Lab booking not found', 404);
      amountInr = booking.totalAmount || 299;
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret && !keyId.includes('placeholder')) {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const order = await razorpay.orders.create({
        amount: Math.max(100, amountInr * 100),
        currency: 'INR',
        receipt: `${parsed.data.kind}_${parsed.data.refId}`,
      });
      return ok({
        orderId: order.id,
        amount: amountInr,
        currency: 'INR',
        keyId,
        testMode: false,
      });
    }

    return ok({
      orderId: `order_test_${Date.now()}`,
      amount: amountInr,
      currency: 'INR',
      keyId: 'rzp_test_mode',
      testMode: true,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create payment order';
    return fail(message, 500);
  }
}

