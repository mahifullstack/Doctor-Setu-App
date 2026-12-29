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
    <Suspense
      fallback={
        <main id="main-content" tabIndex={-1} className="page-loading" aria-busy="true">
          <span className="page-loading-spinner" aria-hidden="true" />
          <span>Loading Doctor Setu...</span>
        </main>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
