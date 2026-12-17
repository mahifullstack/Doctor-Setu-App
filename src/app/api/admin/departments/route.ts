import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { DepartmentModel } from '@/models/db';

const createDepartmentSchema = z.object({
  name: z.string().trim().min(2, 'Department name is required'),
  nameHi: z.string().trim().optional().default(''),
  icon: z.string().trim().min(1, 'Emoji icon is required').default('🩺'),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, or hyphens')
    .optional(),
  description: z.string().trim().optional().default(''),
  isActive: z.boolean().optional().default(true),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const departments = await DepartmentModel.find({}).sort({ name: 1 }).lean();
    return ok(
      departments.map((d) => ({
        id: d._id.toString(),
        name: d.name,
        nameHi: d.nameHi || '',
        icon: d.icon,
        slug: d.slug,
        description: d.description || '',
        isActive: d.isActive,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch departments';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createDepartmentSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
    const slug =
      parsed.data.slug ||
      parsed.data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    const exists = await DepartmentModel.findOne({ slug });
    if (exists) {
      return fail('A department with this slug already exists', 409);
    }

    const dept = await DepartmentModel.create({
      name: parsed.data.name,
      nameHi: parsed.data.nameHi,
      icon: parsed.data.icon,
      slug,
      description: parsed.data.description,
      isActive: parsed.data.isActive,
    });

    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'CREATE_DEPARTMENT',
      module: 'Departments',
      targetId: dept._id.toString(),
      summary: `Created department "${dept.name}"`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok(
      {
        id: dept._id.toString(),
        name: dept.name,
        icon: dept.icon,
        slug: dept.slug,
        isActive: dept.isActive,
      },
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create department';
    return fail(message, 500);
  }
}

