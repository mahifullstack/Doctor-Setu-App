import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireAdmin } from '@/lib/admin-guard';
import { AuditLogModel } from '@/models/db';

// Read-only endpoint: Audit logs cannot be modified or deleted via API.
export async function GET(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim();
    const moduleFilter = (searchParams.get('module') || 'all').trim();
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(50, Math.max(5, Number(searchParams.get('limit') || '20') || 20));

    const filter: Record<string, unknown> = {};
    if (moduleFilter && moduleFilter !== 'all') {
      filter.module = moduleFilter;
    }
    if (q) {
      const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { action: regex },
        { summary: regex },
        { adminName: regex },
        { adminEmail: regex },
        { targetId: regex },
        { module: regex },
      ];
    }

    const [logs, total, distinctModules] = await Promise.all([
      AuditLogModel.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      AuditLogModel.countDocuments(filter),
      AuditLogModel.distinct('module'),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return ok({
      logs: logs.map((l) => ({
        id: l._id.toString(),
        adminName: l.adminName,
        adminEmail: l.adminEmail,
        action: l.action,
        module: l.module,
        targetId: l.targetId || '',
        summary: l.summary,
        details: l.details || null,
        createdAt: l.createdAt,
      })),
      modules: distinctModules.sort(),
      total,
      page,
      totalPages,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load audit logs';
    return fail(message, 500);
  }
}
