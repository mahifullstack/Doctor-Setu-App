import { NextRequest } from 'next/server';
import { ok, fail } from '@/lib/api-response';
import { getCachedApprovedLabs } from '@/lib/home-data';
import { getActiveLabCategories } from '@/lib/lab-categories';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    const category = (searchParams.get('category') || 'all').trim().toLowerCase();
    const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '4') || 4));

    const [allLabs, categories] = await Promise.all([
      getCachedApprovedLabs(),
      category && category !== 'all' ? getActiveLabCategories() : Promise.resolve([]),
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

      if (q) {
        const matchName = lab.name.toLowerCase().includes(q);
        const matchTagline = lab.tagline.toLowerCase().includes(q);
        const matchCity = lab.city.toLowerCase().includes(q);
        const matchTests = lab.popularTests.some((t) => t.name.toLowerCase().includes(q));
        return matchName || matchTagline || matchCity || matchTests;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const labs = filtered.slice(start, start + limit);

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

