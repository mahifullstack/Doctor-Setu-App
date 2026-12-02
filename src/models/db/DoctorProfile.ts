import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type ConsultType = 'online' | 'offline' | 'both';

export interface IDoctorProfile extends Document {
  providerId: Types.ObjectId;
  departmentId: Types.ObjectId;
  qualification: string;
  experience: number;
  regNo: string;
  regCouncil: string;
  fees: number;
  bio: string;
  languages: string[];
  clinicName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  consultType: ConsultType;
  symptomTags: string[];
  rating: number;
  reviewsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const DoctorProfileSchema = new Schema<IDoctorProfile>(
  {
    providerId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      unique: true,
    },
    departmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Department',
      required: true,
      index: true,
    },
    qualification: {
      type: String,
      required: true,
      trim: true,
    },
    experience: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    regNo: {
      type: String,
      required: true,
      trim: true,
    },
    regCouncil: {
      type: String,
      required: true,
      trim: true,
    },
    fees: {
      type: Number,
      required: true,
      min: 0,
      default: 500,
    },
    bio: {
      type: String,
      default: '',
      trim: true,
    },
    languages: {
      type: [String],
      default: ['English', 'Hindi'],
    },
    clinicName: {
      type: String,
      required: true,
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
    consultType: {
      type: String,
      enum: ['online', 'offline', 'both'],
      default: 'both',
    },
    symptomTags: {
      type: [String],
      default: [],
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

export const DoctorProfileModel: Model<IDoctorProfile> =
  mongoose.models.DoctorProfile ||
  mongoose.model<IDoctorProfile>('DoctorProfile', DoctorProfileSchema);

