import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { fail } from '@/lib/api-response';
import { getCurrentUser } from '@/lib/auth';
import { readPrivateDocument } from '@/lib/private-storage';
import { ProviderDocumentModel } from '@/models/db';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') {
      return fail('Forbidden: Admin access required', 403);
    }

    const { id } = await context.params;
    await connectDB();

    const doc = await ProviderDocumentModel.findById(id).lean();
    if (!doc) {
      return fail('Document not found', 404);
    }

    const fileBuffer = await readPrivateDocument(doc.filePath);
    const filename = doc.originalName || 'document';

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        'Content-Type': doc.mimeType || 'application/octet-stream',
        'Content-Disposition': `inline; filename="${encodeURIComponent(filename)}"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to read document';
    return fail(message, 500);
  }
}

