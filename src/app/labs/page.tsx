import type { Metadata } from 'next';
import { getCachedApprovedLabs } from '@/lib/home-data';
import { getActiveLabCategories } from '@/lib/lab-categories';
import { LabsDirectoryView } from '@/views/labs/LabsDirectoryView';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Lab & Test Booking — Diagnostic Centers | Doctor Setu',
  description:
    'Browse verified diagnostic labs, filter by test category, verification, city, home sample collection, and book lab tests online.',
};

export default async function LabsPage() {
  const [labs, categories] = await Promise.all([
    getCachedApprovedLabs(),
    getActiveLabCategories(),
  ]);

  const cities = Array.from(
    new Set(labs.map((l) => l.city.trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  return (
    <LabsDirectoryView
      initialLabs={labs}
      categories={categories}
      cities={cities}
    />
  );
}
