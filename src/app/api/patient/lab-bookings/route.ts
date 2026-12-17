import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import {
  LabBookingModel,
  LabProfileModel,
  LabTestModel,
  NotificationModel,
  ProviderModel,
} from '@/models/db';

const createLabBookingSchema = z.object({
  labId: z.string().min(1),
  testIds: z.array(z.string().min(1)).min(1, 'Select at least one test'),
  date: z.string().min(4),
  collectionType: z.enum(['home', 'visit']),
  address: z.string().trim().optional().default(''),
  patientName: z.string().trim().optional().default(''),
  patientMobile: z.string().trim().optional().default(''),
});

export async function GET() {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const [bookings, approvedLabs, allTests] = await Promise.all([
      LabBookingModel.find({ patientId: guard.user.userId })
        .sort({ createdAt: -1 })
        .lean(),
      ProviderModel.find({ type: 'lab', status: 'approved' }).lean(),
      LabTestModel.find({ isActive: true }).lean(),
    ]);

    const labProfiles = await LabProfileModel.find({
      providerId: { $in: approvedLabs.map((l) => l._id) },
    }).lean();

    const labProfileMap = new Map(
      labProfiles.map((lp) => [lp.providerId.toString(), lp])
    );
    const testMap = new Map(allTests.map((t) => [t._id.toString(), t]));

    return ok({
      bookings: bookings.map((b) => {
        const lp = labProfileMap.get(b.labId.toString());
        return {
          id: b._id.toString(),
          bookingId: b.bookingId,
          labName: lp?.labName || 'Diagnostic Lab',
          tests: b.testIds.map((id) => testMap.get(id.toString())?.name || 'Test'),
          date: b.date,
          collectionType: b.collectionType,
          status: b.status,
          reportFile: b.reportFile || '',
          totalAmount: b.totalAmount || 0,
        };
      }),
      labs: approvedLabs.map((l) => {
        const lp = labProfileMap.get(l._id.toString());
        const tests = allTests
          .filter((t) => t.labId.toString() === l._id.toString())
          .map((t) => ({
            id: t._id.toString(),
            name: t.name,
            price: t.price,
            sampleType: t.sampleType,
            reportTime: t.reportTime,
          }));
        return {
          id: l._id.toString(),
          name: lp?.labName || l.slug,
          city: lp?.city || '',
          homeCollection: lp?.homeCollection ?? true,
          tests,
        };
      }),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load lab bookings';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createLabBookingSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const { labId, testIds, date, collectionType, address, patientName, patientMobile } = parsed.data;

    const labProvider = await ProviderModel.findOne({
      _id: labId,
      type: 'lab',
      status: 'approved',
    });
    if (!labProvider) return fail('Selected laboratory is not available', 404);

    const tests = await LabTestModel.find({
      _id: { $in: testIds },
      labId: labProvider._id,
    }).lean();
    if (tests.length === 0) return fail('Selected tests not found', 400);

    const totalAmount = tests.reduce((sum, t) => sum + t.price, 0);
    const bookingId = `LAB-${Math.floor(100000 + Math.random() * 900000)}`;

    const booking = await LabBookingModel.create({
      bookingId,
      patientId: guard.user.userId,
      patientName: patientName || guard.user.name || '',
      patientMobile: patientMobile || '',
      labId: labProvider._id,
      testIds: tests.map((t) => t._id),
      date,
      collectionType,
      status: 'booked',
      totalAmount,
      address,
    });

    await NotificationModel.create({
      userId: labProvider.userId,
      message: `New lab test booking (${bookingId}) for ${date} (${collectionType}).`,
      isRead: false,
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
    const message = error instanceof Error ? error.message : 'Failed to book lab tests';
    return fail(message, 500);
  }
}

