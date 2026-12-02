import { getHomeData } from '@/lib/home-data';
import { HomeView } from '@/views/home/HomeView';

export default async function HomePage() {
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
