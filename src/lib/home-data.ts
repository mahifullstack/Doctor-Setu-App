import { unstable_cache } from 'next/cache';
import { connectDB } from '@/lib/db';
import { calculateNextAvailableSlot } from '@/lib/slots';
import type { Doctor, Lab, Speciality } from '@/models';
import {
  AppointmentModel,
  BannerModel,
  DepartmentModel,
  DoctorProfileModel,
  FaqModel,
  LabProfileModel,
  LabTestModel,
  ProviderModel,
  ScheduleModel,
  SettingModel,
  TestimonialModel,
  UserModel,
} from '@/models/db';

export interface CmsBannerItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
<<<<<<< HEAD
  sectionSlot: 1 | 2 | 3;
  isPriority: boolean;
  statusBadge: string;
  actualPrice: string;
  discountedPrice: string;
  tags: string[];
  buttonText: string;
  smallText: string;
  imageBadge: string;
  imageBadgePos: 'top' | 'bottom';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
}

export interface CmsFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CmsTestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface SiteSettingsMap {
  siteName: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  contactHours: string;
  heroRating: string;
  heroReviewsCount: string;
<<<<<<< HEAD
  heroCard1Name: string;
  heroCard1Image: string;
  heroCard2Name: string;
  heroCard2Image: string;
  heroCard3Name: string;
  heroCard3Image: string;
  adSection1Priority: string;
  adSection2Priority: string;
  adSection3Priority: string;
  featuredVisualizerDoctorId: string;
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
}

export interface HomePageData {
  specialities: Speciality[];
  doctors: Doctor[];
  totalApprovedDoctors: number;
  labs: Lab[];
  banners: CmsBannerItem[];
  faqs: CmsFaqItem[];
  testimonials: CmsTestimonialItem[];
  settings: SiteSettingsMap;
}

const DEFAULT_SETTINGS: SiteSettingsMap = {
  siteName: 'Doctor Setu',
  contactAddress: 'Ahmedabad & Gandhinagar, Gujarat',
  contactPhone: '(1800) 200-SETU',
  contactEmail: 'care@doctorsetu.in',
  contactHours: '24/7 Telemedicine & Emergency',
  heroRating: '4.9/5',
  heroReviewsCount: '18,500+',
<<<<<<< HEAD
  heroCard1Name: '',
  heroCard1Image: '/images/doctor-male.jpg',
  heroCard2Name: '',
  heroCard2Image: '/images/doctor-female.jpg',
  heroCard3Name: '',
  heroCard3Image: '/images/live-consult.jpg',
  adSection1Priority: '1',
  adSection2Priority: '2',
  adSection3Priority: '3',
  featuredVisualizerDoctorId: '',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
};

async function fetchApprovedDoctorsRaw(): Promise<Doctor[]> {
  await connectDB();

  const providers = await ProviderModel.find({
    type: 'doctor',
    status: 'approved',
  }).lean();

  if (providers.length === 0) return [];

  const providerIds = providers.map((p) => p._id);
  const userIds = providers.map((p) => p.userId);

  const [users, profiles, departments, schedules, appointments] = await Promise.all([
    UserModel.find({ _id: { $in: userIds }, isActive: true }).lean(),
    DoctorProfileModel.find({ providerId: { $in: providerIds } }).lean(),
    DepartmentModel.find({ isActive: true }).lean(),
    ScheduleModel.find({ doctorId: { $in: providerIds } }).lean(),
    AppointmentModel.find({
      doctorId: { $in: providerIds },
      status: { $ne: 'cancelled' },
    }).lean(),
  ]);

  const userMap = new Map(users.map((u) => [u._id.toString(), u]));
  const profileMap = new Map(profiles.map((p) => [p.providerId.toString(), p]));
  const deptMap = new Map(departments.map((d) => [d._id.toString(), d]));

  const schedulesByDoc = new Map<string, typeof schedules>();
  for (const sch of schedules) {
    const key = sch.doctorId.toString();
    const list = schedulesByDoc.get(key) || [];
    list.push(sch);
    schedulesByDoc.set(key, list);
  }

  const apptsByDoc = new Map<string, typeof appointments>();
  for (const appt of appointments) {
    const key = appt.doctorId.toString();
    const list = apptsByDoc.get(key) || [];
    list.push(appt);
    apptsByDoc.set(key, list);
  }

  const doctors: Doctor[] = [];

  for (const prov of providers) {
    const pid = prov._id.toString();
    const user = userMap.get(prov.userId.toString());
    const profile = profileMap.get(pid);
    if (!user || !profile) continue;

    const dept = deptMap.get(profile.departmentId.toString());
    const docSchedules = schedulesByDoc.get(pid) || [];
    const docAppts = apptsByDoc.get(pid) || [];

    const slotInfo = calculateNextAvailableSlot(
      docSchedules.map((s) => ({
        day: s.day,
        startTime: s.startTime,
        endTime: s.endTime,
        slotDuration: s.slotDuration,
        isLeave: s.isLeave,
      })),
      docAppts.map((a) => ({
        date: a.date,
        time: a.time,
        status: a.status,
      }))
    );

    doctors.push({
      id: pid,
      slug: prov.slug,
      isVerified: prov.isVerified ?? true,
      name: user.name,
      specialty: dept?.name || 'Specialist',
      specialtySlug: dept?.slug || 'general',
      qualification: profile.qualification,
      experienceYears: profile.experience,
      hospital: profile.clinicName,
      city: profile.city,
      rating: profile.rating,
      reviewsCount: profile.reviewsCount,
      consultationFee: profile.fees,
      avatarIcon: '👨‍⚕️',
      image: prov.photo || undefined,
      availableToday: slotInfo.availableToday,
      nextSlotTime: slotInfo.nextSlotLabel,
      symptoms: profile.symptomTags,
      videoConsult: {
        available: profile.consultType === 'online' || profile.consultType === 'both',
        fee: profile.fees,
        nextSlot: slotInfo.nextSlotLabel,
      },
      clinicVisit: {
        available: profile.consultType === 'offline' || profile.consultType === 'both',
        fee: profile.fees,
        nextSlot: slotInfo.nextSlotLabel,
        clinicName: profile.clinicName,
        address: profile.address.toLowerCase().includes(profile.city.toLowerCase())
          ? profile.address
          : `${profile.address}, ${profile.city}`,
      },
    });
  }

  return doctors;
}

async function fetchApprovedLabsRaw(): Promise<Lab[]> {
  await connectDB();

  const providers = await ProviderModel.find({
    type: 'lab',
    status: 'approved',
  }).lean();

  if (providers.length === 0) return [];

  const providerIds = providers.map((p) => p._id);
  const [profiles, tests] = await Promise.all([
    LabProfileModel.find({ providerId: { $in: providerIds } }).lean(),
    LabTestModel.find({ labId: { $in: providerIds }, isActive: true }).lean(),
  ]);

  const profileMap = new Map(profiles.map((p) => [p.providerId.toString(), p]));
  const testsByLab = new Map<string, typeof tests>();
  for (const t of tests) {
    const key = t.labId.toString();
    const list = testsByLab.get(key) || [];
    list.push(t);
    testsByLab.set(key, list);
  }

  const labs: Lab[] = [];
  for (const prov of providers) {
    const pid = prov._id.toString();
    const profile = profileMap.get(pid);
    if (!profile) continue;

    const labTests = testsByLab.get(pid) || [];
    const prices = labTests.map((t) => t.price);
    const startingPrice = prices.length > 0 ? Math.min(...prices) : 299;

    labs.push({
      id: pid,
      slug: prov.slug,
      isVerified: prov.isVerified ?? true,
      name: profile.labName,
      tagline: profile.about || 'NABL Accredited Diagnostic Center',
      accreditation: profile.nablNo || profile.licenseNo,
      rating: profile.rating,
      reviewsCount: profile.reviewsCount,
      experienceYears: 10,
      homePickupTime: profile.homeCollection ? '30 Mins Guaranteed' : 'Lab Visit Only',
      homePickupFee: profile.homeCollection ? 'FREE Home Sample Collection' : 'Walk-in Center',
      reportDelivery: labTests[0]?.reportTime || '6-12 Hrs Digital Report',
      startingPrice,
      popularTests: labTests.slice(0, 4).map((t) => ({
        name: t.name,
        price: t.price,
        originalPrice: t.originalPrice,
      })),
      badge: profile.nablNo ? 'VERIFIED NABL LAB' : 'VERIFIED LAB',
      discountBadge: '40% OFF',
      avatarIcon: '🧪',
      image: prov.photo || undefined,
      city: profile.city,
      timing: `${profile.opensAt} - ${profile.closesAt}`,
    });
  }

  return labs;
}

export const getCachedDepartmentsWithCounts = unstable_cache(
  async (): Promise<Speciality[]> => {
    await connectDB();
    const [departments, approvedDoctors, profiles] = await Promise.all([
      DepartmentModel.find({ isActive: true }).sort({ name: 1 }).lean(),
      ProviderModel.find({ type: 'doctor', status: 'approved' }).lean(),
      DoctorProfileModel.find({}).lean(),
    ]);

    const approvedIds = new Set(approvedDoctors.map((d) => d._id.toString()));
    const totalByDept = new Map<string, number>();
    const onlineByDept = new Map<string, number>();

    for (const prof of profiles) {
      if (!approvedIds.has(prof.providerId.toString())) continue;
      const dId = prof.departmentId.toString();
      totalByDept.set(dId, (totalByDept.get(dId) || 0) + 1);
      if (prof.consultType === 'online' || prof.consultType === 'both') {
        onlineByDept.set(dId, (onlineByDept.get(dId) || 0) + 1);
      }
    }

    return departments.map((d) => {
      const dId = d._id.toString();
      return {
        id: dId,
        title: d.name,
        titleHi: d.nameHi || d.name,
        slug: d.slug,
        icon: d.icon,
        doctorsCount: totalByDept.get(dId) || 0,
        onlineCount: onlineByDept.get(dId) || 0,
        avgWaitTime: d.avgWaitTime || '10 Mins',
        description: d.description || '',
        symptoms: d.symptoms || [],
      };
    });
  },
  ['departments-with-counts'],
  { revalidate: 60, tags: ['departments', 'doctors'] }
);

export const getCachedApprovedDoctors = unstable_cache(
  async () => fetchApprovedDoctorsRaw(),
  ['approved-doctors'],
  { revalidate: 60, tags: ['doctors', 'appointments', 'departments'] }
);

export const getCachedApprovedLabs = unstable_cache(
  async () => fetchApprovedLabsRaw(),
  ['approved-labs'],
  { revalidate: 60, tags: ['labs'] }
);

export const getCachedCmsData = unstable_cache(
  async () => {
    await connectDB();
    const [banners, faqs, testimonials, settingsRows] = await Promise.all([
      BannerModel.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      FaqModel.find({ isActive: true }).sort({ order: 1 }).lean(),
      TestimonialModel.find({ isActive: true }).lean(),
      SettingModel.find({}).lean(),
    ]);

    const settings: SiteSettingsMap = { ...DEFAULT_SETTINGS };
    for (const row of settingsRows) {
      if (row.key in settings) {
        (settings as unknown as Record<string, string>)[row.key] = row.value;
      }
    }

    return {
      banners: banners.map((b) => ({
        id: b._id.toString(),
        title: b.title,
        subtitle: b.subtitle || '',
        imageUrl: b.imageUrl || '',
        linkUrl: b.linkUrl || '',
<<<<<<< HEAD
        sectionSlot: (b.sectionSlot === 2 || b.sectionSlot === 3 ? b.sectionSlot : 1) as 1 | 2 | 3,
        isPriority: Boolean(b.isPriority),
        statusBadge: b.statusBadge || '',
        actualPrice: b.actualPrice || '',
        discountedPrice: b.discountedPrice || '',
        tags: Array.isArray(b.tags) ? b.tags.slice(0, 3) : [],
        buttonText: b.buttonText || '',
        smallText: b.smallText || '',
        imageBadge: b.imageBadge || '',
        imageBadgePos: (b.imageBadgePos === 'top' ? 'top' : 'bottom') as 'top' | 'bottom',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      })),
      faqs: faqs.map((f) => ({
        id: f._id.toString(),
        question: f.question,
        answer: f.answer,
      })),
      testimonials: testimonials.map((t) => ({
        id: t._id.toString(),
        name: t.name,
        role: t.role || 'Patient',
        quote: t.quote,
        rating: t.rating,
      })),
      settings,
    };
  },
  ['cms-data'],
  { revalidate: 60, tags: ['cms'] }
);

export async function getHomeData(): Promise<HomePageData> {
  try {
    const [specialities, doctors, labs, cms] = await Promise.all([
      getCachedDepartmentsWithCounts(),
      getCachedApprovedDoctors(),
      getCachedApprovedLabs(),
      getCachedCmsData(),
    ]);

    return {
      specialities,
      doctors,
      totalApprovedDoctors: doctors.length,
      labs,
      banners: cms.banners,
      faqs: cms.faqs,
      testimonials: cms.testimonials,
      settings: cms.settings,
    };
  } catch (error) {
    console.error('getHomeData fallback (DB unavailable):', error);
    return {
      specialities: [],
      doctors: [],
      totalApprovedDoctors: 0,
      labs: [],
      banners: [],
      faqs: [],
      testimonials: [],
      settings: DEFAULT_SETTINGS,
    };
  }
}

