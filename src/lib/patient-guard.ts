import { getCurrentUser, type AuthTokenPayload } from '@/lib/auth';
import { fail } from '@/lib/api-response';

export async function requirePatient(): Promise<
  | { user: AuthTokenPayload; errorResponse: null }
  | { user: null; errorResponse: ReturnType<typeof fail> }
> {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, errorResponse: fail('Unauthorized', 401) };
  }
  if (user.role !== 'patient') {
    return {
      user: null,
      errorResponse: fail('Forbidden: Patient access required', 403),
    };
  }
  return { user, errorResponse: null };
}

