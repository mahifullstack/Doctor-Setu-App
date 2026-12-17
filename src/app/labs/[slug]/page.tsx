import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { LabProfileModel, LabTestModel, ProviderModel } from '@/models/db';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const provider = await ProviderModel.findOne({ slug, type: 'lab', status: 'approved' }).lean();
  if (!provider) return { title: 'Lab Not Found | Doctor Setu' };
  const profile = await LabProfileModel.findOne({ providerId: provider._id }).lean();
  return {
    title: `${profile?.labName || 'Diagnostic Lab'} | Doctor Setu`,
    description: profile?.about || 'Book NABL accredited diagnostic lab tests on Doctor Setu.',
  };
}

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connectDB();

  const provider = await ProviderModel.findOne({
    slug,
    type: 'lab',
    status: 'approved',
  }).lean();

  if (!provider) {
    notFound();
  }

  const [profile, tests] = await Promise.all([
    LabProfileModel.findOne({ providerId: provider._id }).lean(),
    LabTestModel.find({ labId: provider._id, isActive: true }).lean(),
  ]);

  if (!profile) {
    notFound();
  }

  return (
<<<<<<< HEAD
    <main id="main-content" tabIndex={-1} style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 1rem 4rem', overflowWrap: 'anywhere', minHeight: '80vh', background: 'var(--bg-cream)' }}>
=======
    <main style={{ padding: '7rem 1.25rem 4rem', minHeight: '80vh', background: 'var(--bg-cream)' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      <div className="container" style={{ maxWidth: '980px' }}>
        <Link
          href="/#lab-booking"
          style={{ color: 'var(--primary-green-dark)', fontWeight: 600, fontSize: '0.9rem' }}
        >
          ← Back to All Labs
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
          <span
            style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              background: provider.isVerified === false ? '#fef3c7' : 'var(--primary-green-light)',
              color: provider.isVerified === false ? '#b45309' : 'var(--primary-green-dark)',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}
          >
            {provider.isVerified === false
              ? 'UNVERIFIED DIAGNOSTIC LAB'
              : `${profile.nablNo ? `NABL ACCREDITED (${profile.nablNo})` : 'VERIFIED DIAGNOSTIC LAB'}`}
          </span>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginTop: '0.5rem' }}>
            {profile.labName}
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>{profile.about}</p>

          <div
            style={{
              marginTop: '1.25rem',
              display: 'grid',
<<<<<<< HEAD
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
=======
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              gap: '1rem',
              padding: '1rem',
              background: 'var(--bg-cream)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div>
              <strong>Address:</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {profile.address}, {profile.city}, {profile.state} - {profile.pincode}
              </p>
            </div>
            <div>
              <strong>Timings:</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {profile.opensAt} – {profile.closesAt}
              </p>
            </div>
            <div>
              <strong>Home Collection:</strong>
              <p style={{ color: 'var(--primary-green-dark)', fontWeight: 600, fontSize: '0.9rem' }}>
                {profile.homeCollection ? 'Free 30-Min Home Pickup' : 'Lab Visit Only'}
              </p>
            </div>
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '1.75rem', marginBottom: '0.85rem' }}>
            Available Diagnostic Tests ({tests.length})
          </h2>

          {tests.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No tests listed yet.</p>
          ) : (
<<<<<<< HEAD
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
=======
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              {tests.map((test) => (
                <div
                  key={test._id.toString()}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{test.name}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      Sample: {test.sampleType} • Report: {test.reportTime}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.35rem' }}>
                    <span style={{ fontWeight: 800, color: 'var(--primary-green-dark)', fontSize: '1.1rem' }}>
                      ₹{test.price}
                    </span>
                    <Link
                      href="/login"
                      style={{
                        padding: '0.45rem 0.9rem',
                        borderRadius: '9999px',
                        background: 'var(--primary-green)',
                        color: '#fff',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                      }}
                    >
                      Book Test
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

