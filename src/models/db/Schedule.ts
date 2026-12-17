import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface ISchedule extends Document {
  doctorId: Types.ObjectId;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isLeave: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema = new Schema<ISchedule>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
      index: true,
    },
    day: {
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      required: true,
    },
    startTime: {
      type: String,
      required: true,
      default: '09:00',
    },
    endTime: {
      type: String,
      required: true,
      default: '18:00',
    },
    slotDuration: {
      type: Number,
      required: true,
      default: 15,
      min: 5,
    },
    isLeave: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

ScheduleSchema.index({ doctorId: 1, day: 1 }, { unique: true });

export const ScheduleModel: Model<ISchedule> =
  mongoose.models.Schedule ||
  mongoose.model<ISchedule>('Schedule', ScheduleSchema);

