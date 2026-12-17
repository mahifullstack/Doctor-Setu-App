import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import { ensureDefaultLabCategories } from '@/lib/lab-categories';
import { LabCategoryModel } from '@/models/db';

const createLabCategorySchema = z.object({
  name: z.string().trim().min(2, 'Category name is required'),
  nameHi: z.string().trim().optional().default(''),
  nameGu: z.string().trim().optional().default(''),
  icon: z.string().trim().min(1, 'Emoji icon is required').default('🧪'),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, or hyphens')
    .optional(),
  keywords: z.array(z.string().trim()).optional().default([]),
  isActive: z.boolean().optional().default(true),
});

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await ensureDefaultLabCategories();
    const categories = await LabCategoryModel.find({})
      .sort({ createdAt: 1, name: 1 })
      .lean();

    return ok(
      categories.map((c) => ({
        id: c._id.toString(),
        name: c.name,
        nameHi: c.nameHi || '',
        nameGu: c.nameGu || '',
        icon: c.icon || '🧪',
        slug: c.slug,
        keywords: Array.isArray(c.keywords) ? c.keywords : [],
        isActive: c.isActive,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch lab categories';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = createLabCategorySchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
    const baseSlug =
      parsed.data.slug ||
      parsed.data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const exists = await LabCategoryModel.findOne({ slug: baseSlug });
    if (exists) {
      return fail('A diagnostic category with this slug already exists', 409);
    }

    const keywords = parsed.data.keywords
      .map((k) => k.toLowerCase().trim())
      .filter(Boolean);

    const created = await LabCategoryModel.create({
      ...parsed.data,
      slug: baseSlug,
      keywords: keywords.length > 0 ? keywords : [baseSlug],
    });

    revalidatePublicSite();
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'CREATE_LAB_CATEGORY',
      module: 'Diagnostic Categories',
      targetId: created._id.toString(),
      summary: `Created diagnostic category "${created.name}"`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok(
      {
        id: created._id.toString(),
        name: created.name,
        nameHi: created.nameHi || '',
        nameGu: created.nameGu || '',
        icon: created.icon,
        slug: created.slug,
        keywords: created.keywords,
        isActive: created.isActive,
      },
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create lab category';
    return fail(message, 500);
  }
}

