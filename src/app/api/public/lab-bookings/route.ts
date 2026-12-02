import { NextRequest } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { LabBookingModel, LabTestModel, ProviderModel } from '@/models/db';

const publicLabBookingSchema = z.object({
  labId: z.string().trim().min(1, 'Laboratory is required'),
  testIds: z.array(z.string().trim().min(1)).min(1, 'Select at least one test'),
  patientName: z.string().trim().min(2, 'Patient name is required'),
  patientMobile: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
  date: z.string().trim().min(4, 'Preferred date is required'),
  collectionType: z.enum(['home', 'visit']),
  address: z.string().trim().optional().default(''),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const labId = (searchParams.get('labId') || '').trim();
    if (!labId) {
      return fail('labId is required', 400);
    }

    await connectDB();
    const labProvider = await ProviderModel.findOne({
      _id: labId,
      type: 'lab',
      status: 'approved',
    }).lean();
    if (!labProvider) {
      return fail('Laboratory not found', 404);
    }

    const tests = await LabTestModel.find({
      labId: labProvider._id,
      isActive: true,
    })
      .sort({ price: 1 })
      .lean();

    return ok({
      tests: tests.map((t) => ({
        id: t._id.toString(),
        name: t.name,
        price: t.price,
        sampleType: t.sampleType,
        reportTime: t.reportTime,
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load lab tests';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = publicLabBookingSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
    const { labId, testIds, patientName, patientMobile, date, collectionType, address } =
      parsed.data;

    if (collectionType === 'home' && !address.trim()) {
      return fail('Pickup address is required for home sample collection', 400);
    }

    const labProvider = await ProviderModel.findOne({
      _id: labId,
      type: 'lab',
      status: 'approved',
    }).lean();
    if (!labProvider) {
      return fail('Selected laboratory is not available', 404);
    }

    const tests = await LabTestModel.find({
      _id: { $in: testIds },
      labId: labProvider._id,
      isActive: true,
    }).lean();
    if (tests.length === 0) {
      return fail('Selected tests not found', 400);
    }

    const session = await getCurrentUser();
    const totalAmount = tests.reduce((sum, t) => sum + t.price, 0);
    const bookingId = `LAB-${Math.floor(100000 + Math.random() * 900000)}`;

    const booking = await LabBookingModel.create({
      bookingId,
      patientId: session?.role === 'patient' ? session.userId : null,
      patientName,
      patientMobile,
      labId: labProvider._id,
      testIds: tests.map((t) => t._id),
      date,
      collectionType,
      status: 'booked',
      totalAmount,
      address,
    });

    return ok(
      {
        id: booking._id.toString(),
        bookingId: booking.bookingId,
        totalAmount: booking.totalAmount,
      },
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to book lab test';
    return fail(message, 500);
  }
}

