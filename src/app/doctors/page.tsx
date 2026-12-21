import type { Metadata } from 'next';
import { getCachedApprovedDoctors, getCachedDepartmentsWithCounts } from '@/lib/home-data';
import { DoctorsDirectoryView } from '@/views/doctors/DoctorsDirectoryView';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Doctor Booking — Find & Book Specialists | Doctor Setu',
  description:
    'Browse verified and specialist doctors, filter by category, verification, city, consultation mode, and book appointments online.',
};

export default async function DoctorsPage() {
  const [doctors, specialities] = await Promise.all([
    getCachedApprovedDoctors(),
    getCachedDepartmentsWithCounts(),
  ]);

  const cities = Array.from(
    new Set(doctors.map((d) => d.city.trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  return (
    <DoctorsDirectoryView
      initialDoctors={doctors}
      specialities={specialities}
      cities={cities}
    />
  );
}
