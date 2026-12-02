import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type ProviderType = 'doctor' | 'lab';
export type ProviderStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export interface IProvider extends Document {
  userId: Types.ObjectId;
  type: ProviderType;
  status: ProviderStatus;
  isVerified: boolean;
  slug: string;
  photo?: string;
  rejectionReason?: string;
  approvedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const ProviderSchema = new Schema<IProvider>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ['doctor', 'lab'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'suspended'],
      default: 'pending',
      index: true,
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    photo: {
      type: String,
      default: '',
    },
    rejectionReason: {
      type: String,
      default: '',
      trim: true,
    },
    approvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const ProviderModel: Model<IProvider> =
  mongoose.models.Provider ||
  mongoose.model<IProvider>('Provider', ProviderSchema);
