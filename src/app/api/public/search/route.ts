import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import {
  getCachedApprovedDoctors,
  getCachedApprovedLabs,
  getCachedDepartmentsWithCounts,
} from '@/lib/home-data';
<<<<<<< HEAD
import { expandSearchQueries } from '@/lib/translate-server';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    if (!q) {
      return ok({ doctors: [], labs: [], departments: [] });
    }

<<<<<<< HEAD
    const [allDoctors, allLabs, allDepts, searchTerms] = await Promise.all([
      getCachedApprovedDoctors(),
      getCachedApprovedLabs(),
      getCachedDepartmentsWithCounts(),
      expandSearchQueries(q),
=======
    const [allDoctors, allLabs, allDepts] = await Promise.all([
      getCachedApprovedDoctors(),
      getCachedApprovedLabs(),
      getCachedDepartmentsWithCounts(),
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    ]);

    const doctors = allDoctors
      .filter((d) => {
<<<<<<< HEAD
        const haystack = [d.name, d.specialty, d.hospital, d.city, ...d.symptoms]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
=======
        return (
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.hospital.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.symptoms.some((s) => s.toLowerCase().includes(q))
        );
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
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
=======
        return (
          l.name.toLowerCase().includes(q) ||
          l.city.toLowerCase().includes(q) ||
          l.tagline.toLowerCase().includes(q) ||
          l.popularTests.some((t) => t.name.toLowerCase().includes(q))
        );
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
        const haystack = [dept.title, dept.titleHi || '', ...dept.symptoms]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
=======
        return (
          dept.title.toLowerCase().includes(q) ||
          dept.symptoms.some((s) => s.toLowerCase().includes(q))
        );
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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

