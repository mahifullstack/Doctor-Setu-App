import { connectDB } from '@/lib/db';
import { AuditLogModel, UserModel } from '@/models/db';

export interface LogAdminActionInput {
  adminId: string;
  adminEmail?: string;
  adminName?: string;
  action: string;
  module: string;
  targetId?: string;
  summary: string;
  details?: Record<string, unknown>;
}

export function buildFieldDiffs(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
  fields: string[]
): string[] {
  const diffs: string[] = [];
  for (const field of fields) {
    if (!(field in after) || after[field] === undefined) continue;
    const prevStr = Array.isArray(before[field])
      ? (before[field] as unknown[]).join(', ')
      : String(before[field] ?? '');
    const nextStr = Array.isArray(after[field])
      ? (after[field] as unknown[]).join(', ')
      : String(after[field] ?? '');
    if (prevStr !== nextStr) {
      diffs.push(`${field}: "${prevStr}" → "${nextStr}"`);
    }
  }
  return diffs;
}

export async function logAdminAction(input: LogAdminActionInput): Promise<void> {
  try {
    await connectDB();
    let adminName = input.adminName || '';
    let adminEmail = input.adminEmail || '';

    if (!adminName || !adminEmail) {
      const user = await UserModel.findById(input.adminId).select('name email').lean();
      if (user) {
        adminName = adminName || user.name || 'Super Admin';
        adminEmail = adminEmail || user.email || '';
      }
    }

    await AuditLogModel.create({
      adminId: input.adminId,
      adminName: adminName || 'Super Admin',
      adminEmail,
      action: input.action,
      module: input.module,
      targetId: input.targetId || '',
      summary: input.summary,
      details: input.details,
    });
  } catch (err) {
    console.error('Failed to write audit log:', err);
  }
}
