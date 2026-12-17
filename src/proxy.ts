import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME, verifyAuthToken } from '@/lib/auth';

const ROLE_HOME: Record<'admin' | 'provider' | 'patient', string> = {
  admin: '/admin',
  provider: '/provider',
  patient: '/patient',
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const user = token ? await verifyAuthToken(token) : null;

<<<<<<< HEAD
  if (pathname === '/login' || pathname === '/register') {
    if (user) {
      return NextResponse.redirect(new URL(ROLE_HOME[user.role], request.url));
    }
    return NextResponse.next();
  }

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  if (!user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && user.role !== 'admin') {
    return NextResponse.redirect(new URL(ROLE_HOME[user.role], request.url));
  }

  if (pathname.startsWith('/provider') && user.role !== 'provider') {
    return NextResponse.redirect(new URL(ROLE_HOME[user.role], request.url));
  }

  if (pathname.startsWith('/patient') && user.role !== 'patient') {
    return NextResponse.redirect(new URL(ROLE_HOME[user.role], request.url));
  }

  return NextResponse.next();
}

export const config = {
<<<<<<< HEAD
  matcher: ['/admin/:path*', '/provider/:path*', '/patient/:path*', '/login', '/register'],
=======
  matcher: ['/admin/:path*', '/provider/:path*', '/patient/:path*'],
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
};

