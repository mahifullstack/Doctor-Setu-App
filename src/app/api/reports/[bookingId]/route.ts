import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { fail } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { readPrivateDocument } from '@/lib/private-storage';
import { LabBookingModel } from '@/models/db';

export async function GET(
  _req: Request,
  context: { params: Promise<{ bookingId: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return fail('Unauthorized', 401);

    const { bookingId } = await context.params;
    await connectDB();

    const booking = await LabBookingModel.findById(bookingId).lean();
    if (!booking || !booking.reportFile) {
      return fail('Report not found', 404);
    }

    const isOwner = booking.patientId?.toString() === user.userId;
    const isAdmin = user.role === 'admin';
    const isOwningLab = user.role === 'provider' && user.providerId === booking.labId.toString();

    if (!isOwner && !isAdmin && !isOwningLab) {
      return fail('Forbidden', 403);
    }

    const buffer = await readPrivateDocument(booking.reportFile);
    const isPdf = booking.reportFile.toLowerCase().endsWith('.pdf');

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': isPdf ? 'application/pdf' : 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${booking.bookingId}-report${isPdf ? '.pdf' : ''}"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to download report';
    return fail(message, 500);
  }
}

