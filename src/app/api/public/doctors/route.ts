import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import { getCachedApprovedDoctors } from '@/lib/home-data';
import { expandSearchQueries } from '@/lib/translate-server';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    const department = (searchParams.get('department') || 'all').trim().toLowerCase();
    const verified = (searchParams.get('verified') || 'all').trim().toLowerCase();
    const city = (searchParams.get('city') || 'all').trim().toLowerCase();
    const consultType = (searchParams.get('consultType') || 'all').trim().toLowerCase();
    const availableToday = searchParams.get('availableToday') === 'true';
    const maxFee = Number(searchParams.get('maxFee') || '0') || 0;
    const minRating = Number(searchParams.get('minRating') || '0') || 0;
    const sort = (searchParams.get('sort') || 'recommended').trim().toLowerCase();
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '4') || 4));

    const allDoctors = await getCachedApprovedDoctors();
    const searchTerms = q ? await expandSearchQueries(q) : [];

    const filtered = allDoctors.filter((doc) => {
      if (department && department !== 'all' && doc.specialtySlug !== department) {
        return false;
      }

      if (verified === 'verified' && !doc.isVerified) {
        return false;
      }
      if (verified === 'unverified' && doc.isVerified !== false) {
        return false;
      }

      if (city && city !== 'all' && doc.city.trim().toLowerCase() !== city) {
        return false;
      }

      if (consultType === 'online' && !doc.videoConsult?.available) {
        return false;
      }
      if (consultType === 'clinic' && !doc.clinicVisit?.available) {
        return false;
      }

      if (availableToday && !doc.availableToday) {
        return false;
      }

      if (maxFee > 0 && doc.consultationFee > maxFee) {
        return false;
      }

      if (minRating > 0 && doc.rating < minRating) {
        return false;
      }

      if (searchTerms.length > 0) {
        const haystack = [
          doc.name,
          doc.specialty,
          doc.hospital,
          doc.clinicVisit?.clinicName || '',
          doc.clinicVisit?.address || '',
          doc.city,
          ...doc.symptoms,
        ]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
      }
      return true;
    });

    const sorted = [...filtered];
    if (sort === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else if (sort === 'fee_asc') {
      sorted.sort((a, b) => a.consultationFee - b.consultationFee);
    } else if (sort === 'fee_desc') {
      sorted.sort((a, b) => b.consultationFee - a.consultationFee);
    } else if (sort === 'experience') {
      sorted.sort((a, b) => b.experienceYears - a.experienceYears);
    } else {
      sorted.sort(
        (a, b) =>
          Number(b.isVerified ?? true) - Number(a.isVerified ?? true) ||
          b.rating - a.rating
      );
    }

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const doctors = sorted.slice(start, start + limit);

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
