import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction, buildFieldDiffs } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { LabCategoryModel } from '@/models/db';

const updateLabCategorySchema = z.object({
  name: z.string().trim().min(2).optional(),
  nameHi: z.string().trim().optional(),
  nameGu: z.string().trim().optional(),
  icon: z.string().trim().min(1).optional(),
  keywords: z.array(z.string().trim()).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateLabCategorySchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await LabCategoryModel.findById(id).lean();
    if (!existing) return fail('Diagnostic category not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const updatePayload = {
      ...parsed.data,
      ...(parsed.data.keywords !== undefined
        ? {
            keywords: parsed.data.keywords
              .map((k) => k.toLowerCase().trim())
              .filter(Boolean),
          }
        : {}),
    };

    const updated = await LabCategoryModel.findByIdAndUpdate(
      id,
      { $set: updatePayload },
      { new: true }
    );
    if (!updated) return fail('Diagnostic category not found', 404);

<<<<<<< HEAD
    const diffs = buildFieldDiffs(
      existing as unknown as Record<string, unknown>,
      updatePayload as unknown as Record<string, unknown>,
      ['name', 'nameHi', 'nameGu', 'icon', 'keywords', 'isActive']
    );

    revalidatePublicSite();
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_LAB_CATEGORY',
      module: 'Diagnostic Categories',
      targetId: updated._id.toString(),
      summary:
        diffs.length > 0
          ? `Updated diagnostic category "${existing.name}": ${diffs.join(', ')}`
          : `Updated diagnostic category "${updated.name}"`,
      details: parsed.data,
    });
=======
    revalidatePublicSite();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({
      id: updated._id.toString(),
      name: updated.name,
      nameHi: updated.nameHi || '',
      nameGu: updated.nameGu || '',
      icon: updated.icon,
      slug: updated.slug,
      keywords: updated.keywords,
      isActive: updated.isActive,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update lab category';
    return fail(message, 500);
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { id } = await context.params;
    await connectDB();
    const deleted = await LabCategoryModel.findByIdAndDelete(id);
    if (!deleted) return fail('Diagnostic category not found', 404);

    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'DELETE_LAB_CATEGORY',
      module: 'Diagnostic Categories',
      targetId: id,
      summary: `Deleted diagnostic category "${deleted.name}"`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete lab category';
    return fail(message, 500);
  }
}

