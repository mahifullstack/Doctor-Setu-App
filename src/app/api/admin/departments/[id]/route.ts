import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction, buildFieldDiffs } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { DepartmentModel } from '@/models/db';

const updateDepartmentSchema = z.object({
  name: z.string().trim().min(2).optional(),
  nameHi: z.string().trim().optional(),
  icon: z.string().trim().min(1).optional(),
  description: z.string().trim().optional(),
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
    const parsed = updateDepartmentSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
<<<<<<< HEAD
    const existing = await DepartmentModel.findById(id).lean();
    if (!existing) return fail('Department not found', 404);

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    const updated = await DepartmentModel.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    if (!updated) return fail('Department not found', 404);

<<<<<<< HEAD
    const diffs = buildFieldDiffs(
      existing as unknown as Record<string, unknown>,
      parsed.data as unknown as Record<string, unknown>,
      ['name', 'nameHi', 'icon', 'description', 'isActive']
    );

    revalidatePublicSite();
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPDATE_DEPARTMENT',
      module: 'Departments',
      targetId: updated._id.toString(),
      summary:
        diffs.length > 0
          ? `Updated department "${existing.name}": ${diffs.join(', ')}`
          : `Updated department "${updated.name}"`,
      details: parsed.data,
    });
=======
    revalidatePublicSite();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({
      id: updated._id.toString(),
      name: updated.name,
      icon: updated.icon,
      slug: updated.slug,
      isActive: updated.isActive,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update department';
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
    const deleted = await DepartmentModel.findByIdAndDelete(id);
    if (!deleted) return fail('Department not found', 404);

    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'DELETE_DEPARTMENT',
      module: 'Departments',
      targetId: id,
      summary: `Deleted department "${deleted.name}"`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete department';
    return fail(message, 500);
  }
}

