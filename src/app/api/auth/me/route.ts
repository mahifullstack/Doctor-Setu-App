import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { ProviderModel, UserModel } from '@/models/db';

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return fail('Unauthorized', 401);
    }

    await connectDB();
    const user = await UserModel.findById(session.userId).lean();
    if (!user || !user.isActive) {
      return fail('Unauthorized', 401);
    }

    let providerInfo: {
      id: string;
      type: 'doctor' | 'lab';
      status: string;
      slug: string;
    } | null = null;

    if (user.role === 'provider') {
      const provider = await ProviderModel.findOne({ userId: user._id }).lean();
      if (provider) {
        providerInfo = {
          id: provider._id.toString(),
          type: provider.type,
          status: provider.status,
          slug: provider.slug,
        };
      }
    }

    return ok({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        provider: providerInfo,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch session';
    return fail(message, 500);
  }
}

