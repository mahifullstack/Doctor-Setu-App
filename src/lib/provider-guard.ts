import { connectDB } from '@/lib/db';
import { getCurrentUser, type AuthTokenPayload } from '@/lib/auth';
import { fail } from '@/lib/api-response';
import { ProviderModel, type IProvider, type ProviderType } from '@/models/db';

export async function requireProvider(expectedType?: ProviderType): Promise<
  | { user: AuthTokenPayload; provider: IProvider; errorResponse: null }
  | { user: null; provider: null; errorResponse: ReturnType<typeof fail> }
> {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, provider: null, errorResponse: fail('Unauthorized', 401) };
  }
  if (user.role !== 'provider') {
    return {
      user: null,
      provider: null,
      errorResponse: fail('Forbidden: Provider access required', 403),
    };
  }

  await connectDB();
  const provider = await ProviderModel.findOne({ userId: user.userId });
  if (!provider || provider.status !== 'approved') {
    return {
      user: null,
      provider: null,
      errorResponse: fail('Forbidden: Approved provider account required', 403),
    };
  }

  if (expectedType && provider.type !== expectedType) {
    return {
      user: null,
      provider: null,
      errorResponse: fail(`Forbidden: Only ${expectedType} providers can access this resource`, 403),
    };
  }

  return { user, provider, errorResponse: null };
}

