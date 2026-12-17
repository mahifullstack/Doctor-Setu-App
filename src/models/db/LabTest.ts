import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface ILabTest extends Document {
  labId: Types.ObjectId;
  name: string;
  price: number;
  originalPrice?: number;
  sampleType: string;
  reportTime: string;
  categoryId?: Types.ObjectId | null;
  isPackage: boolean;
  includedTests: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LabTestSchema = new Schema<ILabTest>(
  {
    labId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    sampleType: {
      type: String,
      required: true,
      default: 'Blood',
      trim: true,
    },
    reportTime: {
      type: String,
      required: true,
      default: '12 Hours',
      trim: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Department',
      default: null,
    },
    isPackage: {
      type: Boolean,
      default: false,
    },
    includedTests: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const LabTestModel: Model<ILabTest> =
  mongoose.models.LabTest ||
  mongoose.model<ILabTest>('LabTest', LabTestSchema);

