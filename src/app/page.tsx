import { Suspense } from 'react';
import { getHomeData } from '@/lib/home-data';
import { HomeView } from '@/views/home/HomeView';

export const dynamic = 'force-dynamic';

async function HomeContent() {
  const data = await getHomeData();

  return (
    <HomeView
      initialDoctors={data.doctors}
      totalApprovedDoctors={data.totalApprovedDoctors}
      specialities={data.specialities}
      verifiedLabs={data.labs}
      banners={data.banners}
      faqs={data.faqs}
      testimonials={data.testimonials}
      settings={data.settings}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div style={{ padding: '4rem 1.5rem', textAlign: 'center', color: '#506658' }}>Loading Doctor Setu...</div>}>
      <HomeContent />
    </Suspense>
  );
}
