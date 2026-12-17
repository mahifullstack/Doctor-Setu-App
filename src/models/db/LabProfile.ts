import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface ILabProfile extends Document {
  providerId: Types.ObjectId;
  labName: string;
  contactPerson: string;
  licenseNo: string;
  nablNo?: string;
  homeCollection: boolean;
  opensAt: string;
  closesAt: string;
  about: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  rating: number;
  reviewsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const LabProfileSchema = new Schema<ILabProfile>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      unique: true,
    },
    labName: {
      type: String,
      required: true,
      trim: true,
    },
    contactPerson: {
      type: String,
      required: true,
      trim: true,
    },
    licenseNo: {
      type: String,
      required: true,
      trim: true,
    },
    nablNo: {
      type: String,
      default: '',
      trim: true,
    },
    homeCollection: {
      type: Boolean,
      default: true,
    },
    opensAt: {
      type: String,
      required: true,
      default: '07:00 AM',
    },
    closesAt: {
      type: String,
      required: true,
      default: '09:00 PM',
    },
    about: {
      type: String,
      default: '',
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    pincode: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const LabProfileModel: Model<ILabProfile> =
  mongoose.models.LabProfile ||
  mongoose.model<ILabProfile>('LabProfile', LabProfileSchema);

