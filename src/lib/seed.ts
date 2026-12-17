import { connectDB } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { mockDoctors, mockLabs, mockSpecialities } from '@/controllers/doctorController';
import {
  DepartmentModel,
  DoctorProfileModel,
  LabProfileModel,
  LabTestModel,
  ProviderModel,
  ScheduleModel,
  SettingModel,
  UserModel,
} from '@/models/db';
import type { DayOfWeek } from '@/models/db/Schedule';

export interface SeedSummary {
  adminCreated: boolean;
  departmentsCount: number;
  doctorsCount: number;
  labsCount: number;
  demoPatientReady: boolean;
}

const EXTRA_DEPARTMENTS = [
  {
    slug: 'gynecology',
    name: 'Gynecology',
    nameHi: 'स्त्री रोग (Gynecology)',
    icon: '🤰',
    avgWaitTime: '12 Mins',
    description: 'Women health, pregnancy care, PCOD & maternity consultation',
    symptoms: ['PCOD / PCOS', 'Pregnancy Care', 'Irregular Periods', 'Pelvic Pain'],
  },
  {
    slug: 'ent',
    name: 'ENT',
    nameHi: 'कान, नाक व गला (ENT)',
    icon: '👂',
    avgWaitTime: '10 Mins',
    description: 'Ear, nose, throat infections, sinusitis & hearing care',
    symptoms: ['Sore Throat', 'Sinus Pain', 'Ear Infection', 'Tonsillitis'],
  },
];

const DEFAULT_DAYS: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

/**
 * Idempotent database seeder.
 * Creates Super Admin, 8 Departments, sample approved Doctors & Labs, and a demo Patient.
 */
export async function seedDatabase(): Promise<SeedSummary> {
  await connectDB();

  // 1. Super Admin
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@doctorsetu.in').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';

  let adminCreated = false;
  const existingAdmin = await UserModel.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await UserModel.create({
      name: 'Super Admin',
      email: adminEmail,
      mobile: '9999999999',
      password: await hashPassword(adminPassword),
      role: 'admin',
      isActive: true,
    });
    adminCreated = true;
  }

  // 2. Seed 8 Departments
  const allDepartments = [
      ...mockSpecialities.map((s) => ({
        slug: s.slug,
        name: s.title,
        nameHi: s.titleHi,
        icon: s.icon,
        avgWaitTime: s.avgWaitTime,
        description: s.description,
        symptoms: s.symptoms,
      })),
      ...EXTRA_DEPARTMENTS,
    ];

    const deptMap = new Map<string, string>();
    for (const dept of allDepartments) {
      const doc = await DepartmentModel.findOneAndUpdate(
        { slug: dept.slug },
        {
          $setOnInsert: {
            slug: dept.slug,
            name: dept.name,
            nameHi: dept.nameHi,
            icon: dept.icon,
            avgWaitTime: dept.avgWaitTime,
            description: dept.description,
            symptoms: dept.symptoms,
            isActive: true,
          },
        },
      { upsert: true, new: true }
      );
      deptMap.set(dept.slug, doc._id.toString());
    }

    // 3. Seed Approved Doctors from mockDoctors
    let doctorsCount = 0;
    for (let i = 0; i < mockDoctors.length; i += 1) {
      const doc = mockDoctors[i];
    const email = `doctor${i + 1}@doctorsetu.in`;
    const mobile = `980000010${i}`;

        let user = await UserModel.findOne({ email });
        if(!user) {
          user = await UserModel.create({
            name: doc.name,
            email,
            mobile,
            password: await hashPassword('Doctor@123456'),
            role: 'provider',
            isActive: true,
          });
        }

    let provider = await ProviderModel.findOne({ slug: doc.id });
        if(!provider) {
          provider = await ProviderModel.create({
            userId: user._id,
            type: 'doctor',
            status: 'approved',
            slug: doc.id,
            photo: doc.image || '',
            approvedAt: new Date(),
          });
        }

    const departmentId =
          deptMap.get(doc.specialtySlug) || Array.from(deptMap.values())[0];

        const existingProfile = await DoctorProfileModel.findOne({
          providerId: provider._id,
        });
        if(!existingProfile) {
          await DoctorProfileModel.create({
            providerId: provider._id,
            departmentId,
            qualification: doc.qualification,
            experience: doc.experienceYears,
            regNo: `MCI-${20200 + i}`,
            regCouncil: 'Gujarat Medical Council',
            fees: doc.consultationFee,
            bio: `${doc.specialty} at ${doc.hospital}, ${doc.city}.`,
            languages: ['English', 'Hindi', 'Gujarati'],
            clinicName: doc.clinicVisit.clinicName || doc.hospital,
            address: doc.clinicVisit.address || doc.hospital,
            city: doc.city,
            state: 'Gujarat',
            pincode: '380015',
            consultType: 'both',
            symptomTags: doc.symptoms,
            rating: doc.rating,
            reviewsCount: doc.reviewsCount,
          });

          for (const day of DEFAULT_DAYS) {
            await ScheduleModel.updateOne(
              { doctorId: provider._id, day },
              {
                $setOnInsert: {
                  doctorId: provider._id,
                  day,
                  startTime: '09:30',
                  endTime: '19:00',
                  slotDuration: 15,
                  isLeave: false,
                },
              },
              { upsert: true }
            );
          }
        }
    doctorsCount += 1;
      }

      // 4. Seed Approved Labs from mockLabs
      let labsCount = 0;
      for (let i = 0; i < mockLabs.length; i += 1) {
        const lab = mockLabs[i];
        const email = `lab${i + 1}@doctorsetu.in`;
        const mobile = `970000020${i}`;

        let user = await UserModel.findOne({ email });
        if (!user) {
          user = await UserModel.create({
            name: lab.name,
            email,
            mobile,
            password: await hashPassword('Lab@123456'),
            role: 'provider',
            isActive: true,
          });
        }

        let provider = await ProviderModel.findOne({ slug: lab.id });
        if (!provider) {
          provider = await ProviderModel.create({
            userId: user._id,
            type: 'lab',
            status: 'approved',
            slug: lab.id,
            photo: '',
            approvedAt: new Date(),
          });
        }

        const existingLabProfile = await LabProfileModel.findOne({
          providerId: provider._id,
        });
        if (!existingLabProfile) {
          await LabProfileModel.create({
            providerId: provider._id,
            labName: lab.name,
            contactPerson: `${lab.name} Coordinator`,
            licenseNo: `LAB-GJ-${1000 + i}`,
            nablNo: lab.accreditation,
            homeCollection: true,
            opensAt: '06:30 AM',
            closesAt: '10:00 PM',
            about: lab.tagline,
            address: 'SG Highway, Satellite',
            city: lab.city,
            state: 'Gujarat',
            pincode: '380015',
            rating: lab.rating,
            reviewsCount: lab.reviewsCount,
          });

          for (const t of lab.popularTests) {
            await LabTestModel.create({
              labId: provider._id,
              name: t.name,
              price: t.price,
              originalPrice: t.originalPrice,
              sampleType: 'Blood',
              reportTime: lab.reportDelivery,
              isActive: true,
            });
          }
        }
        labsCount += 1;
      }

      // 5. Demo Patient
      const patientEmail = 'patient@doctorsetu.in';
      const existingPatient = await UserModel.findOne({ email: patientEmail });
      if (!existingPatient) {
        await UserModel.create({
          name: 'Aarav Patel',
          email: patientEmail,
          mobile: '9600000300',
          password: await hashPassword('Patient@123456'),
          role: 'patient',
          isActive: true,
        });
      }

      // 6. Default Site Settings
      await SettingModel.updateOne(
        { key: 'siteName' },
        { $setOnInsert: { key: 'siteName', value: 'Doctor Setu' } },
        { upsert: true }
      );

      return {
        adminCreated,
        departmentsCount: allDepartments.length,
        doctorsCount,
        labsCount,
        demoPatientReady: true,
      };
    }
