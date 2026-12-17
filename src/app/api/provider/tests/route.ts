import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { LabTestModel } from '@/models/db';

const createTestSchema = z.object({
  name: z.string().trim().min(2),
  price: z.coerce.number().min(1),
  originalPrice: z.coerce.number().min(0).optional(),
  sampleType: z.string().trim().min(2).default('Blood'),
  reportTime: z.string().trim().min(2).default('12 Hours'),
  isPackage: z.boolean().optional().default(false),
  includedTests: z.array(z.string()).optional().default([]),
});

const patchTestSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).optional(),
  price: z.coerce.number().min(1).optional(),
  sampleType: z.string().trim().optional(),
  reportTime: z.string().trim().optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const tests = await LabTestModel.find({ labId: guard.provider._id })
      .sort({ createdAt: -1 })
      .lean();
    return ok(
      tests.map((t) => ({
        id: t._id.toString(),
        name: t.name,
        price: t.price,
        originalPrice: t.originalPrice,
        sampleType: t.sampleType,
        reportTime: t.reportTime,
        isPackage: t.isPackage,
        includedTests: t.includedTests || [],
        isActive: t.isActive,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch lab tests';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createTestSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const created = await LabTestModel.create({
      labId: guard.provider._id,
      ...parsed.data,
      isActive: true,
    });

    revalidateTag('labs', 'max');
    return ok({ id: created._id.toString() }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create lab test';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = patchTestSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const { id, ...update } = parsed.data;
    const updated = await LabTestModel.findOneAndUpdate(
      { _id: id, labId: guard.provider._id },
      { $set: update },
      { new: true }
    );
    if (!updated) return fail('Test not found', 404);

    revalidateTag('labs', 'max');
    return ok({ id: updated._id.toString() });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update lab test';
    return fail(message, 500);
  }
}

export async function DELETE(req: Request) {
  const guard = await requireProvider('lab');
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return fail('id is required', 400);

    await connectDB();
    await LabTestModel.findOneAndDelete({ _id: id, labId: guard.provider._id });
    revalidateTag('labs', 'max');
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete lab test';
    return fail(message, 500);
  }
}

