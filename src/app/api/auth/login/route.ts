import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  signAuthToken,
  verifyPassword,
} from '@/lib/auth';
import { ProviderModel, UserModel } from '@/models/db';

const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`login:${ip}`, 15, 60_000);
    if (!rl.allowed) {
      return fail(`Too many login attempts. Try again in ${rl.retryAfterSeconds}s`, 429);
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();

    const { email, password } = parsed.data;
    const user = await UserModel.findOne({ email }).select('+password');

    if (!user) {
      return fail('Invalid email or password', 401);
    }

    if (!user.isActive) {
      return fail('Your account has been deactivated. Please contact support.', 403);
    }

    const passwordValid = await verifyPassword(password, user.password);
    if (!passwordValid) {
      return fail('Invalid email or password', 401);
    }

    let providerType: 'doctor' | 'lab' | null = null;
    let providerId: string | null = null;

    if (user.role === 'provider') {
      const provider = await ProviderModel.findOne({ userId: user._id });
      if (!provider) {
        return fail('Provider profile not found. Please contact support.', 404);
      }

      if (provider.status === 'pending') {
        return fail(
          'Your provider account is pending admin approval. You will be able to log in once verified.',
          403
        );
      }

      if (provider.status === 'rejected') {
        const reason = provider.rejectionReason
          ? ` Reason: ${provider.rejectionReason}`
          : '';
        return fail(
          `Your provider application was rejected.${reason}`,
          403
        );
      }

      if (provider.status === 'suspended') {
        return fail(
          'Your provider account has been suspended. Please contact Super Admin.',
          403
        );
      }

      providerType = provider.type;
      providerId = provider._id.toString();
    }

    const token = await signAuthToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      providerType,
      providerId,
    });

    const response = ok({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        providerType,
        providerId,
      },
    });

    response.cookies.set(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Login failed';
    return fail(message, 500);
  }
}

