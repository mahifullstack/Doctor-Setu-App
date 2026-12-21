import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import {
  getCachedApprovedDoctors,
  getCachedApprovedLabs,
  getCachedDepartmentsWithCounts,
} from '@/lib/home-data';
import { expandSearchQueries } from '@/lib/translate-server';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    if (!q) {
      return ok({ doctors: [], labs: [], departments: [] });
    }

    const [allDoctors, allLabs, allDepts, searchTerms] = await Promise.all([
      getCachedApprovedDoctors(),
      getCachedApprovedLabs(),
      getCachedDepartmentsWithCounts(),
      expandSearchQueries(q),
    ]);

    const doctors = allDoctors
      .filter((d) => {
        const haystack = [d.name, d.specialty, d.hospital, d.city, ...d.symptoms]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
      })
      .sort((a, b) => Number(b.isVerified ?? true) - Number(a.isVerified ?? true))
      .slice(0, 5)
      .map((d) => ({
        id: d.id,
        slug: d.slug || d.id,
        name: d.name,
        specialty: d.specialty,
        hospital: d.hospital,
        city: d.city,
        fee: d.consultationFee,
        isVerified: d.isVerified ?? true,
      }));

    const labs = allLabs
      .filter((l) => {
        const haystack = [
          l.name,
          l.city,
          l.tagline,
          l.taglineHi || '',
          l.taglineGu || '',
          ...l.popularTests.map((t) => t.name),
        ]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
      })
      .sort((a, b) => Number(b.isVerified ?? true) - Number(a.isVerified ?? true))
      .slice(0, 5)
      .map((l) => ({
        id: l.id,
        slug: l.slug || l.id,
        name: l.name,
        city: l.city,
        startingPrice: l.startingPrice,
        isVerified: l.isVerified ?? true,
      }));

    const departments = allDepts
      .filter((dept) => {
        const haystack = [dept.title, dept.titleHi || '', ...dept.symptoms]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
      })
      .slice(0, 4)
      .map((dept) => ({
        id: dept.id,
        slug: dept.slug,
        title: dept.title,
        icon: dept.icon,
        onlineCount: dept.onlineCount,
      }));

    return ok({ doctors, labs, departments });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Search failed';
    return fail(message, 500);
  }
}

