import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireProvider } from '@/lib/provider-guard';
import { NotificationModel } from '@/models/db';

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

export async function PATCH() {
  const guard = await requireProvider();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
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

