import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ILabCategory extends Document {
  name: string;
  nameHi?: string;
  nameGu?: string;
  icon: string;
  slug: string;
  keywords: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LabCategorySchema = new Schema<ILabCategory>(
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
    nameGu: {
      type: String,
      default: '',
      trim: true,
    },
    icon: {
      type: String,
      required: true,
      default: '🧪',
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    keywords: {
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

export const LabCategoryModel: Model<ILabCategory> =
  mongoose.models.LabCategory ||
  mongoose.model<ILabCategory>('LabCategory', LabCategorySchema);

