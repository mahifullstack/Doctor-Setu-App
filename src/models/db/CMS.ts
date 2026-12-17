import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBanner extends Document {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  linkUrl?: string;
<<<<<<< HEAD
  sectionSlot: 1 | 2 | 3;
  isPriority: boolean;
  statusBadge?: string;
  actualPrice?: string;
  discountedPrice?: string;
  tags: string[];
  buttonText?: string;
  smallText?: string;
  imageBadge?: string;
  imageBadgePos: 'top' | 'bottom';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  isActive: boolean;
  order: number;
}

const BannerSchema = new Schema<IBanner>(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    imageUrl: { type: String, default: '' },
    linkUrl: { type: String, default: '' },
<<<<<<< HEAD
    sectionSlot: { type: Number, enum: [1, 2, 3], default: 1 },
    isPriority: { type: Boolean, default: false },
    statusBadge: { type: String, default: '', trim: true },
    actualPrice: { type: String, default: '', trim: true },
    discountedPrice: { type: String, default: '', trim: true },
    tags: { type: [String], default: [] },
    buttonText: { type: String, default: '', trim: true },
    smallText: { type: String, default: '', trim: true },
    imageBadge: { type: String, default: '', trim: true },
    imageBadgePos: { type: String, enum: ['top', 'bottom'], default: 'bottom' },
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

<<<<<<< HEAD
if (mongoose.models.Banner && !mongoose.models.Banner.schema.path('sectionSlot')) {
  delete mongoose.models.Banner;
}

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
export const BannerModel: Model<IBanner> =
  mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);

export interface IFaq extends Document {
  question: string;
  answer: string;
  isActive: boolean;
  order: number;
}

const FaqSchema = new Schema<IFaq>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FaqModel: Model<IFaq> =
  mongoose.models.Faq || mongoose.model<IFaq>('Faq', FaqSchema);

export interface ITestimonial extends Document {
  name: string;
  role?: string;
  quote: string;
  rating: number;
  avatar?: string;
  isActive: boolean;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: 'Patient', trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    avatar: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const TestimonialModel: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);

export interface IPage extends Document {
  slug: string;
  title: string;
  content: string;
  isActive: boolean;
}

const PageSchema = new Schema<IPage>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const PageModel: Model<IPage> =
  mongoose.models.Page || mongoose.model<IPage>('Page', PageSchema);

export interface ISetting extends Document {
  key: string;
  value: string;
}

const SettingSchema = new Schema<ISetting>(
  {
    key: { type: String, required: true, unique: true, trim: true },
    value: { type: String, required: true, default: '' },
  },
  { timestamps: true }
);

export const SettingModel: Model<ISetting> =
  mongoose.models.Setting || mongoose.model<ISetting>('Setting', SettingSchema);

