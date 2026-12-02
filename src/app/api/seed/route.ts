import { ok, fail } from '@/lib/api-response';
import { seedDatabase } from '@/lib/seed';

export async function POST() {
  try {
    const summary = await seedDatabase();
    return ok(summary, 200);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to seed database';
    return fail(message, 500);
  }
}

export async function GET() {
  try {
    const summary = await seedDatabase();
    return ok(summary, 200);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to seed database';
    return fail(message, 500);
  }
}

