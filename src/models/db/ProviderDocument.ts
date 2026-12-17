import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IProviderDocument extends Document {
  providerId: Types.ObjectId;
  docType: string;
  filePath: string;
  originalName?: string;
  mimeType?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProviderDocumentSchema = new Schema<IProviderDocument>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      index: true,
    },
    docType: {
      type: String,
      required: true,
      trim: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      default: '',
    },
    mimeType: {
      type: String,
      default: 'application/octet-stream',
    },
  },
  {
    timestamps: true,
  }
);

export const ProviderDocumentModel: Model<IProviderDocument> =
  mongoose.models.ProviderDocument ||
  mongoose.model<IProviderDocument>('ProviderDocument', ProviderDocumentSchema);

