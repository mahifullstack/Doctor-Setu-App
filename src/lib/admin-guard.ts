import { revalidatePath, revalidateTag } from 'next/cache';
import { getCurrentUser, type AuthTokenPayload } from '@/lib/auth';
import { fail } from '@/lib/api-response';

export async function requireAdmin(): Promise<
  { user: AuthTokenPayload; errorResponse: null } | { user: null; errorResponse: ReturnType<typeof fail> }
> {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, errorResponse: fail('Unauthorized', 401) };
  }
  if (user.role !== 'admin') {
    return { user: null, errorResponse: fail('Forbidden: Super Admin access required', 403) };
  }
  return { user, errorResponse: null };
}

export function revalidatePublicSite() {
  revalidateTag('departments', 'max');
  revalidateTag('doctors', 'max');
  revalidateTag('labs', 'max');
  revalidateTag('cms', 'max');
  revalidateTag('appointments', 'max');
  revalidatePath('/');
}

