import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  nameHi?: string;
  icon: string;
  slug: string;
  avgWaitTime?: string;
  description?: string;
  symptoms?: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentSchema = new Schema<IDepartment>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    nameHi: {
      type: String,
      default: '',
      trim: true,
    },
    icon: {
      type: String,
      required: true,
      default: '🩺',
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    avgWaitTime: {
      type: String,
      default: '10 Mins',
    },
    description: {
      type: String,
      default: '',
    },
    symptoms: {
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

export const DepartmentModel: Model<IDepartment> =
  mongoose.models.Department ||
  mongoose.model<IDepartment>('Department', DepartmentSchema);

