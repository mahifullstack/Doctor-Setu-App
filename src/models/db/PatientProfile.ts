import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IPatientProfile extends Document {
  userId: Types.ObjectId;
  bloodGroup: string;
  allergies: string;
  address: string;
  city: string;
  pincode: string;
  createdAt: Date;
  updatedAt: Date;
}

const PatientProfileSchema = new Schema<IPatientProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bloodGroup: { type: String, default: '', trim: true },
    allergies: { type: String, default: '', trim: true },
    address: { type: String, default: '', trim: true },
    city: { type: String, default: '', trim: true },
    pincode: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export const PatientProfileModel: Model<IPatientProfile> =
  mongoose.models.PatientProfile ||
  mongoose.model<IPatientProfile>('PatientProfile', PatientProfileSchema);

