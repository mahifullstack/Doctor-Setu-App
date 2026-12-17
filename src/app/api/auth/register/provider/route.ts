import { z } from 'zod';
import crypto from 'crypto';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { hashPassword } from '@/lib/auth';
import { savePrivateDocument, savePublicPhoto } from '@/lib/private-storage';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { sendMail } from '@/lib/mailer';
import {
  DepartmentModel,
  DoctorProfileModel,
  LabProfileModel,
  ProviderDocumentModel,
  ProviderModel,
  UserModel,
} from '@/models/db';

const baseProviderSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  type: z.enum(['doctor', 'lab']),
});

const doctorFieldsSchema = z.object({
  departmentId: z.string().trim().min(1, 'Department is required'),
  qualification: z.string().trim().min(2, 'Qualification is required'),
  experience: z.coerce.number().min(0, 'Experience must be 0 or more'),
  regNo: z.string().trim().min(2, 'Registration number is required'),
  regCouncil: z.string().trim().min(2, 'Registration council is required'),
  fees: z.coerce.number().min(0, 'Consultation fees must be 0 or more'),
  bio: z.string().trim().optional().default(''),
  languages: z.string().trim().optional().default('English, Hindi'),
  clinicName: z.string().trim().min(2, 'Clinic/Hospital name is required'),
  address: z.string().trim().min(3, 'Address is required'),
  city: z.string().trim().min(2, 'City is required'),
  state: z.string().trim().min(2, 'State is required'),
  pincode: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, 'Pincode must be 6 digits'),
  consultType: z.enum(['online', 'offline', 'both']).default('both'),
  symptomTags: z.string().trim().optional().default(''),
});

const labFieldsSchema = z.object({
  labName: z.string().trim().min(2, 'Lab name is required'),
  contactPerson: z.string().trim().min(2, 'Contact person is required'),
  licenseNo: z.string().trim().min(2, 'License number is required'),
  nablNo: z.string().trim().optional().default(''),
  homeCollection: z
    .enum(['true', 'false'])
    .optional()
    .default('true')
    .transform((v) => v === 'true'),
  opensAt: z.string().trim().min(2, 'Opening time is required'),
  closesAt: z.string().trim().min(2, 'Closing time is required'),
  about: z.string().trim().optional().default(''),
  address: z.string().trim().min(3, 'Address is required'),
  city: z.string().trim().min(2, 'City is required'),
  state: z.string().trim().min(2, 'State is required'),
  pincode: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, 'Pincode must be 6 digits'),
});

function createUniqueSlug(baseName: string): string {
  const clean = baseName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${clean || 'provider'}-${suffix}`;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`reg-provider:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return fail(`Too many registration attempts. Try again in ${rl.retryAfterSeconds}s`, 429);
    }

    const formData = await req.formData();

    const getField = (key: string): string => {
      const val = formData.get(key);
      return typeof val === 'string' ? val : '';
    };

    const baseParsed = baseProviderSchema.safeParse({
      name: getField('name'),
      email: getField('email'),
      mobile: getField('mobile'),
      password: getField('password'),
      type: getField('type'),
    });

    if (!baseParsed.success) {
      return fail(zodErrorToMessage(baseParsed.error), 400);
    }

    const { name, email, mobile, password, type } = baseParsed.data;

    // Validate type-specific fields before DB writes
    let doctorData: z.infer<typeof doctorFieldsSchema> | null = null;
    let labData: z.infer<typeof labFieldsSchema> | null = null;

    if (type === 'doctor') {
      const parsedDoctor = doctorFieldsSchema.safeParse({
        departmentId: getField('departmentId'),
        qualification: getField('qualification'),
        experience: getField('experience'),
        regNo: getField('regNo'),
        regCouncil: getField('regCouncil'),
        fees: getField('fees'),
        bio: getField('bio'),
        languages: getField('languages'),
        clinicName: getField('clinicName'),
        address: getField('address'),
        city: getField('city'),
        state: getField('state'),
        pincode: getField('pincode'),
        consultType: getField('consultType') || 'both',
        symptomTags: getField('symptomTags'),
      });
      if (!parsedDoctor.success) {
        return fail(zodErrorToMessage(parsedDoctor.error), 400);
      }
      doctorData = parsedDoctor.data;
    } else {
      const parsedLab = labFieldsSchema.safeParse({
        labName: getField('labName'),
        contactPerson: getField('contactPerson'),
        licenseNo: getField('licenseNo'),
        nablNo: getField('nablNo'),
        homeCollection: getField('homeCollection') || 'true',
        opensAt: getField('opensAt'),
        closesAt: getField('closesAt'),
        about: getField('about'),
        address: getField('address'),
        city: getField('city'),
        state: getField('state'),
        pincode: getField('pincode'),
      });
      if (!parsedLab.success) {
        return fail(zodErrorToMessage(parsedLab.error), 400);
      }
      labData = parsedLab.data;
    }

    // Collect uploaded documents
    const docFiles = formData
      .getAll('documents')
      .filter((item): item is File => item instanceof File && item.size > 0);
    const docTypes = formData
      .getAll('docTypes')
      .map((item) => (typeof item === 'string' && item.trim() ? item.trim() : 'Verification Document'));

    if (docFiles.length === 0) {
      return fail('Please upload at least one verification document (PDF, JPG, PNG)', 400);
    }

    await connectDB();

    const existingUser = await UserModel.findOne({
      $or: [{ email }, { mobile }],
    });
    if (existingUser) {
      const conflictField = existingUser.email === email ? 'email' : 'mobile number';
      return fail(`An account with this ${conflictField} already exists`, 409);
    }

    if (type === 'doctor' && doctorData) {
      const deptExists = await DepartmentModel.findById(doctorData.departmentId);
      if (!deptExists) {
        return fail('Selected department does not exist', 400);
      }
    }

    // Save optional profile / laboratory photo to public/uploads
    const rawPhoto = formData.get('photo');
    let photoUrl = '';
    if (rawPhoto instanceof File && rawPhoto.size > 0) {
      photoUrl = await savePublicPhoto(rawPhoto, 'provider-photos');
    }

    // Save documents to private folder first (validates size & MIME type)
    const savedDocs = await Promise.all(
      docFiles.map(async (file, idx) => {
        const saved = await savePrivateDocument(file, 'provider-docs');
        return {
          docType: docTypes[idx] || 'Verification Document',
          ...saved,
        };
      })
    );

    const passwordHash = await hashPassword(password);
    const user = await UserModel.create({
      name,
      email,
      mobile,
      password: passwordHash,
      role: 'provider',
      isActive: true,
    });

    const slugBase = type === 'lab' && labData ? labData.labName : name;
    const provider = await ProviderModel.create({
      userId: user._id,
      type,
      status: 'pending',
      slug: createUniqueSlug(slugBase),
      ...(photoUrl ? { photo: photoUrl } : {}),
    });

    if (type === 'doctor' && doctorData) {
      await DoctorProfileModel.create({
        providerId: provider._id,
        departmentId: doctorData.departmentId,
        qualification: doctorData.qualification,
        experience: doctorData.experience,
        regNo: doctorData.regNo,
        regCouncil: doctorData.regCouncil,
        fees: doctorData.fees,
        bio: doctorData.bio,
        languages: doctorData.languages
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        clinicName: doctorData.clinicName,
        address: doctorData.address,
        city: doctorData.city,
        state: doctorData.state,
        pincode: doctorData.pincode,
        consultType: doctorData.consultType,
        symptomTags: doctorData.symptomTags
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
    } else if (type === 'lab' && labData) {
      await LabProfileModel.create({
        providerId: provider._id,
        labName: labData.labName,
        contactPerson: labData.contactPerson,
        licenseNo: labData.licenseNo,
        nablNo: labData.nablNo,
        homeCollection: labData.homeCollection,
        opensAt: labData.opensAt,
        closesAt: labData.closesAt,
        about: labData.about,
        address: labData.address,
        city: labData.city,
        state: labData.state,
        pincode: labData.pincode,
      });
    }

    await ProviderDocumentModel.insertMany(
      savedDocs.map((doc) => ({
        providerId: provider._id,
        docType: doc.docType,
        filePath: doc.relativePath,
        originalName: doc.originalName,
        mimeType: doc.mimeType,
      }))
    );

    await sendMail({
      to: user.email,
      subject: 'Doctor Setu Provider Application Received',
      html: `<p>Hi ${user.name},</p><p>Your ${type} registration has been received and is pending Super Admin verification.</p>`,
    });

    return ok(
      {
        providerId: provider._id.toString(),
        status: provider.status,
        type: provider.type,
        message:
          'Registration submitted successfully. Your account is pending Super Admin verification.',
      },
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Provider registration failed';
    return fail(message, 500);
  }
}

