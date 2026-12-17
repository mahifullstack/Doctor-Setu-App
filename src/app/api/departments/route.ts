import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { DepartmentModel } from '@/models/db';

export async function GET() {
  try {
    await connectDB();
    const departments = await DepartmentModel.find({ isActive: true })
      .sort({ name: 1 })
      .lean();

    return ok(
      departments.map((d) => ({
        id: d._id.toString(),
        name: d.name,
        nameHi: d.nameHi || '',
        icon: d.icon,
        slug: d.slug,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch departments';
    return fail(message, 500);
  }
}

