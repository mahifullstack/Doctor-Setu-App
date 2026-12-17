import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import { getCachedApprovedLabs } from '@/lib/home-data';
import { getActiveLabCategories } from '@/lib/lab-categories';
<<<<<<< HEAD
import { expandSearchQueries } from '@/lib/translate-server';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    const category = (searchParams.get('category') || 'all').trim().toLowerCase();
<<<<<<< HEAD
    const verified = (searchParams.get('verified') || 'all').trim().toLowerCase();
    const city = (searchParams.get('city') || 'all').trim().toLowerCase();
    const freeHomePickup = searchParams.get('freeHomePickup') === 'true';
    const maxPrice = Number(searchParams.get('maxPrice') || '0') || 0;
    const minRating = Number(searchParams.get('minRating') || '0') || 0;
    const sort = (searchParams.get('sort') || 'recommended').trim().toLowerCase();
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '4') || 4));

    const [allLabs, categories, searchTerms] = await Promise.all([
      getCachedApprovedLabs(),
      category && category !== 'all' ? getActiveLabCategories() : Promise.resolve([]),
      q ? expandSearchQueries(q) : Promise.resolve([]),
=======
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '4') || 4));

    const [allLabs, categories] = await Promise.all([
      getCachedApprovedLabs(),
      category && category !== 'all' ? getActiveLabCategories() : Promise.resolve([]),
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    ]);

    const activeCat = categories.find((c) => c.slug.toLowerCase() === category);
    const catKeywords = activeCat
      ? (activeCat.keywords.length > 0 ? activeCat.keywords : [activeCat.slug]).map((k) =>
          k.toLowerCase()
        )
      : [category];

    const filtered = allLabs.filter((lab) => {
      if (category && category !== 'all') {
        const matchesCat = lab.popularTests.some((t) => {
          const testName = t.name.toLowerCase();
          return catKeywords.some((kw) => testName.includes(kw));
        });
        if (!matchesCat) return false;
      }

<<<<<<< HEAD
      if (verified === 'verified' && !lab.isVerified) {
        return false;
      }
      if (verified === 'unverified' && lab.isVerified !== false) {
        return false;
      }

      if (city && city !== 'all' && lab.city.trim().toLowerCase() !== city) {
        return false;
      }

      if (freeHomePickup && !lab.homePickupFee.toLowerCase().includes('free')) {
        return false;
      }

      if (maxPrice > 0 && lab.startingPrice > maxPrice) {
        return false;
      }

      if (minRating > 0 && lab.rating < minRating) {
        return false;
      }

      if (searchTerms.length > 0) {
        const haystack = [
          lab.name,
          lab.tagline,
          lab.taglineHi || '',
          lab.taglineGu || '',
          lab.city,
          ...lab.popularTests.map((t) => t.name),
        ]
          .join(' ')
          .toLowerCase();
        return searchTerms.some((term) => haystack.includes(term));
=======
      if (q) {
        const matchName = lab.name.toLowerCase().includes(q);
        const matchTagline = lab.tagline.toLowerCase().includes(q);
        const matchCity = lab.city.toLowerCase().includes(q);
        const matchTests = lab.popularTests.some((t) => t.name.toLowerCase().includes(q));
        return matchName || matchTagline || matchCity || matchTests;
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      }

      return true;
    });

<<<<<<< HEAD
    const sorted = [...filtered];
    if (sort === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else if (sort === 'price_asc') {
      sorted.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sort === 'price_desc') {
      sorted.sort((a, b) => b.startingPrice - a.startingPrice);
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
    const labs = sorted.slice(start, start + limit);
=======
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const labs = filtered.slice(start, start + limit);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    return ok({
      labs,
      total,
      page: safePage,
      limit,
      totalPages,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load labs';
    return fail(message, 500);
  }
}
<<<<<<< HEAD
=======

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
