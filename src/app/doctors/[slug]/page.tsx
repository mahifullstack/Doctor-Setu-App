import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { calculateNextAvailableSlot } from '@/lib/slots';
import type { Doctor } from '@/models';
import {
  AppointmentModel,
  DepartmentModel,
  DoctorProfileModel,
  ProviderModel,
  ReviewModel,
  ScheduleModel,
  UserModel,
} from '@/models/db';
import { DoctorBookButton } from '@/views/detail/DoctorBookButton';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const provider = await ProviderModel.findOne({ slug, type: 'doctor', status: 'approved' }).lean();
  if (!provider) return { title: 'Doctor Not Found | Doctor Setu' };
  const [user, profile] = await Promise.all([
    UserModel.findById(provider.userId).lean(),
    DoctorProfileModel.findOne({ providerId: provider._id }).lean(),
  ]);
  return {
    title: `${user?.name || 'Doctor'} — ${profile?.clinicName || 'Specialist'} | Doctor Setu`,
    description: profile?.bio || `Book an appointment with ${user?.name || 'verified specialist'} on Doctor Setu.`,
  };
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connectDB();

  const provider = await ProviderModel.findOne({
    slug,
    type: 'doctor',
    status: 'approved',
  }).lean();

  if (!provider) {
    notFound();
  }

  const [user, profile, schedules, appointments, reviews] = await Promise.all([
    UserModel.findById(provider.userId).lean(),
    DoctorProfileModel.findOne({ providerId: provider._id }).lean(),
    ScheduleModel.find({ doctorId: provider._id }).lean(),
    AppointmentModel.find({
      doctorId: provider._id,
      status: { $ne: 'cancelled' },
    }).lean(),
    ReviewModel.find({ providerId: provider._id, isApproved: true })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean(),
  ]);

  if (!user || !profile) {
    notFound();
  }

  const department = await DepartmentModel.findById(profile.departmentId).lean();
  const slotInfo = calculateNextAvailableSlot(
    schedules.map((s) => ({
      day: s.day,
      startTime: s.startTime,
      endTime: s.endTime,
      slotDuration: s.slotDuration,
      isLeave: s.isLeave,
    })),
    appointments.map((a) => ({
      date: a.date,
      time: a.time,
      status: a.status,
    }))
  );

  const doctorData: Doctor = {
    id: provider._id.toString(),
    slug: provider.slug,
    name: user.name,
    specialty: department?.name || 'Specialist',
    specialtySlug: department?.slug || 'general',
    qualification: profile.qualification,
    experienceYears: profile.experience,
    hospital: profile.clinicName,
    city: profile.city,
    rating: profile.rating,
    reviewsCount: profile.reviewsCount,
    consultationFee: profile.fees,
    avatarIcon: '👨‍⚕️',
    image: provider.photo || undefined,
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
      address: `${profile.address}, ${profile.city}, ${profile.state} - ${profile.pincode}`,
    },
  };

  return (
<<<<<<< HEAD
    <main id="main-content" tabIndex={-1} style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 1rem 4rem', overflowWrap: 'anywhere', minHeight: '80vh', background: 'var(--bg-cream)' }}>
=======
    <main style={{ padding: '7rem 1.25rem 4rem', minHeight: '80vh', background: 'var(--bg-cream)' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className="container" style={{ maxWidth: '980px' }}>
        <Link
          href="/#doctor-booking"
          style={{ color: 'var(--primary-green-dark)', fontWeight: 600, fontSize: '0.9rem' }}
        >
          ← Back to All Doctors
        </Link>

        <div
          style={{
            marginTop: '1.25rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-card-lg)',
            boxShadow: 'var(--shadow-lg)',
            padding: '2rem',
          }}
        >
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div
              style={{
                width: '104px',
                height: '104px',
                borderRadius: '20px',
                overflow: 'hidden',
                background: 'var(--primary-green-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
              }}
            >
              {provider.photo ? (
                <Image src={provider.photo} alt={user.name} width={104} height={104} style={{ objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-green-dark)' }}>
                  {user.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n: string) => n[0]?.toUpperCase() || '')
                    .join('')}
                </span>
              )}
            </div>

<<<<<<< HEAD
            <div style={{ flex: '1 1 240px', minWidth: 0 }}>
=======
            <div style={{ flex: 1, minWidth: '240px' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              <span
                style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.7rem',
                  borderRadius: '9999px',
                  background: provider.isVerified === false ? '#fef3c7' : 'var(--primary-green-light)',
                  color: provider.isVerified === false ? '#b45309' : 'var(--primary-green-dark)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                }}
              >
                {provider.isVerified === false ? 'UNVERIFIED' : 'VERIFIED'}{' '}
                {department?.name?.toUpperCase() || 'SPECIALIST'}
              </span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginTop: '0.4rem' }}>
                {user.name}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                {profile.qualification} • {profile.experience}+ Years Experience
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                ★ {profile.rating} ({profile.reviewsCount}+ reviews) • Reg: {profile.regNo} ({profile.regCouncil})
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Consultation Fee</div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--primary-green-dark)', marginBottom: '0.6rem' }}>
                ₹{profile.fees}
              </div>
              <DoctorBookButton doctor={doctorData} />
            </div>
          </div>

          <hr style={{ margin: '1.75rem 0', border: 'none', borderTop: '1px solid var(--border-light)' }} />

<<<<<<< HEAD
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
=======
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Clinic & Location</h3>
              <p style={{ fontWeight: 600 }}>{profile.clinicName}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {profile.address}, {profile.city}, {profile.state} - {profile.pincode}
              </p>
              <p style={{ marginTop: '0.6rem', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
                Next Available Slot: {slotInfo.nextSlotLabel}
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>About & Languages</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {profile.bio || `${user.name} is a verified specialist practicing at ${profile.clinicName}.`}
              </p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.88rem' }}>
                <strong>Languages:</strong> {profile.languages.join(', ')}
              </p>
            </div>
          </div>

          {profile.symptomTags.length > 0 && (
            <div style={{ marginTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem' }}>Symptoms & Conditions Treated</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {profile.symptomTags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '9999px',
                      background: 'var(--bg-subtle)',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {reviews.length > 0 && (
            <div style={{ marginTop: '1.75rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Verified Patient Reviews</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {reviews.map((rev) => (
                  <div
                    key={rev._id.toString()}
                    style={{
                      padding: '0.9rem 1rem',
                      background: 'var(--bg-cream)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    <div style={{ color: 'var(--accent-amber)', fontSize: '0.88rem' }}>{'★'.repeat(rev.rating)}</div>
                    <p style={{ fontSize: '0.92rem', marginTop: '0.25rem' }}>{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

