import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { sendMail } from '@/lib/mailer';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  hashPassword,
  signAuthToken,
} from '@/lib/auth';
import { UserModel } from '@/models/db';

const patientRegisterSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`reg-patient:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return fail(`Too many registration attempts. Try again in ${rl.retryAfterSeconds}s`, 429);
    }

    const body = await req.json();
    const parsed = patientRegisterSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();

    const { name, email, mobile, password } = parsed.data;

    const existing = await UserModel.findOne({
      $or: [{ email }, { mobile }],
    });
    if (existing) {
      const conflictField = existing.email === email ? 'email' : 'mobile number';
      return fail(`An account with this ${conflictField} already exists`, 409);
    }

    const passwordHash = await hashPassword(password);
    const user = await UserModel.create({
      name,
      email,
      mobile,
      password: passwordHash,
      role: 'patient',
      isActive: true,
    });

    const token = await signAuthToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
      role: 'patient',
      providerType: null,
      providerId: null,
    });

    const response = ok(
      {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          role: user.role,
        },
      },
      201
    );

    response.cookies.set(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
    await sendMail({
      to: user.email,
      subject: 'Welcome to Doctor Setu',
      html: `<p>Hi ${user.name},</p><p>Your Doctor Setu patient account is ready.</p>`,
    });
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Registration failed';
    return fail(message, 500);
  }
}

