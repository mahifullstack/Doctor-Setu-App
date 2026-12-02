import { ok } from '@/lib/api-response';
import { AUTH_COOKIE_NAME } from '@/lib/auth';

export async function POST() {
  const response = ok({ loggedOut: true });
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}

