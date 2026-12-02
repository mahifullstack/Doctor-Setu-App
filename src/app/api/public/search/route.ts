import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import {
  getCachedApprovedDoctors,
  getCachedApprovedLabs,
  getCachedDepartmentsWithCounts,
} from '@/lib/home-data';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    if (!q) {
      return ok({ doctors: [], labs: [], departments: [] });
    }

    const [allDoctors, allLabs, allDepts] = await Promise.all([
      getCachedApprovedDoctors(),
      getCachedApprovedLabs(),
      getCachedDepartmentsWithCounts(),
    ]);

    const doctors = allDoctors
      .filter((d) => {
        return (
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.hospital.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.symptoms.some((s) => s.toLowerCase().includes(q))
        );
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
        return (
          l.name.toLowerCase().includes(q) ||
          l.city.toLowerCase().includes(q) ||
          l.tagline.toLowerCase().includes(q) ||
          l.popularTests.some((t) => t.name.toLowerCase().includes(q))
        );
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
        return (
          dept.title.toLowerCase().includes(q) ||
          dept.symptoms.some((s) => s.toLowerCase().includes(q))
        );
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

