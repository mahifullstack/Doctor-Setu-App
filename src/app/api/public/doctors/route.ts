import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import { getCachedApprovedDoctors } from '@/lib/home-data';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    const department = (searchParams.get('department') || 'all').trim().toLowerCase();
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '4') || 4));

    const allDoctors = await getCachedApprovedDoctors();

    const filtered = allDoctors.filter((doc) => {
      if (department && department !== 'all' && doc.specialtySlug !== department) {
        return false;
      }
      if (q) {
        const matchName = doc.name.toLowerCase().includes(q);
        const matchSpecialty = doc.specialty.toLowerCase().includes(q);
        const matchHospital = doc.hospital.toLowerCase().includes(q);
        const matchClinic = (doc.clinicVisit?.clinicName || '').toLowerCase().includes(q);
        const matchAddress = (doc.clinicVisit?.address || '').toLowerCase().includes(q);
        const matchCity = doc.city.toLowerCase().includes(q);
        const matchSymptoms = doc.symptoms.some((s) => s.toLowerCase().includes(q));
        return (
          matchName ||
          matchSpecialty ||
          matchHospital ||
          matchClinic ||
          matchAddress ||
          matchCity ||
          matchSymptoms
        );
      }
      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const doctors = filtered.slice(start, start + limit);

    return ok({
      doctors,
      total,
      page: safePage,
      limit,
      totalPages,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load doctors';
    return fail(message, 500);
  }
}

