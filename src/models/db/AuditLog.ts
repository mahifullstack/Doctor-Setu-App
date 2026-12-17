import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IAuditLog extends Document {
  adminId: Types.ObjectId;
  adminName: string;
  adminEmail: string;
  action: string;
  module: string;
  targetId?: string;
  summary: string;
  details?: Record<string, unknown>;
  createdAt: Date;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    adminId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    adminName: {
      type: String,
      default: 'Super Admin',
      trim: true,
    },
    adminEmail: {
      type: String,
      default: '',
      trim: true,
    },
    action: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    module: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    targetId: {
      type: String,
      default: '',
      trim: true,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
    },
    details: {
      type: Schema.Types.Mixed,
      default: undefined,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

function rejectMutation() {
  throw new Error('Audit logs are immutable and cannot be modified or deleted.');
}

AuditLogSchema.pre('updateOne', rejectMutation);
AuditLogSchema.pre('updateMany', rejectMutation);
AuditLogSchema.pre('findOneAndUpdate', rejectMutation);
AuditLogSchema.pre('replaceOne', rejectMutation);
AuditLogSchema.pre('deleteOne', rejectMutation);
AuditLogSchema.pre('deleteMany', rejectMutation);
AuditLogSchema.pre('findOneAndDelete', rejectMutation);

export const AuditLogModel: Model<IAuditLog> =
  mongoose.models.AuditLog || mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
