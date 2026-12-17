import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { hashPassword, verifyPassword } from '@/lib/auth';
import { requireProvider } from '@/lib/provider-guard';
import { UserModel } from '@/models/db';

const changePwdSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

export async function POST(req: Request) {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const body = await req.json();
    const parsed = changePwdSchema.safeParse(body);
    if (!parsed.success) return fail(zodErrorToMessage(parsed.error), 400);

    await connectDB();
    const user = await UserModel.findById(guard.user.userId).select('+password');
    if (!user) return fail('User not found', 404);

    const valid = await verifyPassword(parsed.data.currentPassword, user.password);
    if (!valid) return fail('Current password is incorrect', 400);

    user.password = await hashPassword(parsed.data.newPassword);
    await user.save();

    return ok({ changed: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to change password';
    return fail(message, 500);
  }
}

