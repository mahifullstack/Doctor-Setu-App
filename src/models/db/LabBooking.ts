import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type CollectionType = 'home' | 'visit';
export type LabBookingStatus = 'booked' | 'sample_collected' | 'processing' | 'report_ready';

export interface ILabBooking extends Document {
  bookingId: string;
  patientId?: Types.ObjectId | null;
  patientName?: string;
  patientMobile?: string;
  labId: Types.ObjectId;
  testIds: Types.ObjectId[];
  date: string;
  collectionType: CollectionType;
  status: LabBookingStatus;
  reportFile?: string;
  totalAmount?: number;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LabBookingSchema = new Schema<ILabBooking>(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    patientName: {
      type: String,
      default: '',
      trim: true,
    },
    patientMobile: {
      type: String,
      default: '',
      trim: true,
    },
    labId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      index: true,
    },
    testIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'LabTest',
        required: true,
      },
    ],
    date: {
      type: String,
      required: true,
    },
    collectionType: {
      type: String,
      enum: ['home', 'visit'],
      required: true,
      default: 'home',
    },
    status: {
      type: String,
      enum: ['booked', 'sample_collected', 'processing', 'report_ready'],
      default: 'booked',
      index: true,
    },
    reportFile: {
      type: String,
      default: '',
    },
    totalAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    address: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const LabBookingModel: Model<ILabBooking> =
  mongoose.models.LabBooking ||
  mongoose.model<ILabBooking>('LabBooking', LabBookingSchema);

