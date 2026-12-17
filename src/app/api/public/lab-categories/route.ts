import { ok, fail } from '@/lib/api-response';
import { getActiveLabCategories } from '@/lib/lab-categories';

export async function GET() {
  try {
    const categories = await getActiveLabCategories();
    return ok(categories);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load lab categories';
    return fail(message, 500);
  }
}

