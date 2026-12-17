import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { NotificationModel } from '@/models/db';

const toggleReadSchema = z.object({
  id: z.string().min(1),
  isRead: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const list = await NotificationModel.find({ userId: guard.user.userId })
      .sort({ createdAt: -1 })
      .lean();
    return ok(
      list.map((n) => ({
        id: n._id.toString(),
        message: n.message,
        isRead: n.isRead,
        createdAt: n.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch notifications';
    return fail(message, 500);
  }
}

export async function PATCH(req: Request) {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const rawText = await req.text();
    if (rawText.trim()) {
      const parsed = toggleReadSchema.safeParse(JSON.parse(rawText));
      if (!parsed.success) {
        return fail(parsed.error.issues[0]?.message || 'Invalid payload', 400);
      }
      const nextRead = parsed.data.isRead ?? true;
      const updated = await NotificationModel.findOneAndUpdate(
        { _id: parsed.data.id, userId: guard.user.userId },
        { $set: { isRead: nextRead } },
        { new: true }
      ).lean();
      if (!updated) return fail('Notification not found', 404);
      return ok({ id: updated._id.toString(), isRead: updated.isRead });
    }

    await NotificationModel.updateMany(
      { userId: guard.user.userId, isRead: false },
      { $set: { isRead: true } }
    );
    return ok({ markedAllRead: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update notifications';
    return fail(message, 500);
  }
}

