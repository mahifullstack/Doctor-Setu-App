'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Lab } from '@/models';
import { useInfiniteScroll } from '@/lib/useInfiniteScroll';
import { CityFilterDropdown } from '@/views/components/CityFilterDropdown/CityFilterDropdown';
import styles from '@/views/panel/Panel.module.css';

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

export default function PatientFindLabPage() {
  const [q, setQ] = useState('');
  const [verified, setVerified] = useState<'all' | 'verified' | 'unverified'>('all');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('all');
  const [freeHomePickup, setFreeHomePickup] = useState(false);
  const [maxPrice, setMaxPrice] = useState('0');
  const [minRating, setMinRating] = useState('0');
  const [sort, setSort] = useState('recommended');

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [allCities, setAllCities] = useState<string[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    fetch('/api/public/lab-categories')
      .then((res) => res.json())
      .then((json: { success: boolean; data: CategoryOption[] | null }) => {
        if (json.success && json.data) setCategories(json.data);
      })
      .catch(() => {});

    fetch('/api/public/labs?limit=24')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { labs: Lab[] } | null }) => {
        if (json.success && json.data?.labs) {
          const uniqueCities = Array.from(
            new Set(json.data.labs.map((l) => l.city.trim()).filter(Boolean))
          ).sort((a, b) => a.localeCompare(b));
          setAllCities(uniqueCities);
        }
      })
      .catch(() => {});
  }, []);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams({
      q,
      verified,
      category,
      city,
      freeHomePickup: String(freeHomePickup),
      maxPrice,
      minRating,
      sort,
      limit: '6',
    });
    return params.toString();
  }, [q, verified, category, city, freeHomePickup, maxPrice, minRating, sort]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      fetch(`/api/public/labs?${queryParams}&page=1`)
        .then((res) => res.json())
        .then((json: { success: boolean; data: { labs: Lab[]; total: number } | null }) => {
          if (!active) return;
          if (json.success && json.data) {
            setLabs(json.data.labs);
            setTotal(json.data.total);
            setPage(1);
          }
          setLoading(false);
        })
        .catch(() => {
          if (active) setLoading(false);
        });
    }, 220);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [queryParams]);

  const hasMore = labs.length < total;

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setLoadingMore(true);
    fetch(`/api/public/labs?${queryParams}&page=${nextPage}`)
      .then((res) => res.json())
      .then((json: { success: boolean; data: { labs: Lab[]; total: number } | null }) => {
        if (json.success && json.data) {
          setLabs((prev) => {
            const seen = new Set(prev.map((l) => l.id));
            const next = json.data!.labs.filter((l) => !seen.has(l.id));
            return [...prev, ...next];
          });
          setTotal(json.data.total);
          setPage(nextPage);
        }
      })
      .catch(() => {})
      .finally(() => {
        setLoadingMore(false);
      });
  }, [hasMore, loading, loadingMore, page, queryParams]);

  const sentinelRef = useInfiniteScroll(hasMore, loading || loadingMore, loadMore);

  const hasFilters =
    Boolean(q.trim()) ||
    verified !== 'all' ||
    category !== 'all' ||
    city !== 'all' ||
    freeHomePickup ||
    maxPrice !== '0' ||
    minRating !== '0' ||
    sort !== 'recommended';

  const resetFilters = () => {
    setQ('');
    setVerified('all');
    setCategory('all');
    setCity('all');
    setFreeHomePickup(false);
    setMaxPrice('0');
    setMinRating('0');
    setSort('recommended');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Find a Lab</h1>
          <p className={styles.pageSubtitle}>
            Search diagnostic laboratories and tests by verification, category, city, home pickup, price, and rating.
          </p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 250px' }}
            placeholder="Search by lab name, test (CBC, Thyroid, HbA1c), or city..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            className={styles.select}
            value={verified}
            onChange={(e) => setVerified(e.target.value as 'all' | 'verified' | 'unverified')}
            aria-label="Filter by verification"
          >
            <option value="all">All Labs</option>
            <option value="verified">Verified Only</option>
            <option value="unverified">Not Verified</option>
          </select>
          <select
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by test category"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
          <div style={{ minWidth: '170px' }}>
            <CityFilterDropdown
              cities={allCities}
              value={city}
              onChange={setCity}
              allCitiesLabel="All Cities"
              searchPlaceholder="Search city..."
              noMatchLabel="No cities found"
            />
          </div>
          <select
            className={styles.select}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            aria-label="Filter by max starting price"
          >
            <option value="0">Any Price</option>
            <option value="300">Under ₹300</option>
            <option value="500">Under ₹500</option>
            <option value="1000">Under ₹1,000</option>
          </select>
          <select
            className={styles.select}
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            aria-label="Filter by minimum rating"
          >
            <option value="0">Any Rating</option>
            <option value="4.5">4.5★ &amp; above</option>
            <option value="4">4.0★ &amp; above</option>
            <option value="3">3.0★ &amp; above</option>
            <option value="2">2.0★ &amp; above</option>
          </select>
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort labs"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="price_asc">Sort: Price Low to High</option>
            <option value="price_desc">Sort: Price High to Low</option>
            <option value="experience">Sort: Most Experienced</option>
          </select>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={freeHomePickup}
              onChange={(e) => setFreeHomePickup(e.target.checked)}
            />
            <span>Free Home Pickup</span>
          </label>
          {hasFilters && (
            <button type="button" className={styles.btn} onClick={resetFilters}>
              Reset
            </button>
          )}
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {loading ? 'Searching...' : `${total} lab${total === 1 ? '' : 's'}`}
          </span>
        </div>

        {loading ? (
          <p>Searching...</p>
        ) : labs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No labs match your selected filters.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: '1rem' }}>
            {labs.map((l) => (
              <div
                key={l.id}
                className={styles.resultCard}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{l.name}</div>
                    <span className={`${styles.pill} ${l.isVerified ? styles.pillApproved : styles.pillPending}`}>
                      {l.isVerified ? '✓ Verified' : 'Not Verified'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
                    {l.accreditation} • {l.experienceYears} yrs exp
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {l.city} • {l.timing}
                  </div>
                  <div style={{ fontSize: '0.83rem', marginTop: '0.35rem' }}>
                    ⭐ {l.rating.toFixed(1)} ({l.reviewsCount} reviews) • Pickup: <strong>{l.homePickupFee}</strong>
                  </div>
                  {l.popularTests.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.45rem' }}>
                      {l.popularTests.slice(0, 3).map((t) => (
                        <span
                          key={t.name}
                          style={{
                            fontSize: '0.73rem',
                            padding: '0.15rem 0.5rem',
                            borderRadius: '999px',
                            background: '#f1f7f3',
                            color: 'var(--primary-green-dark)',
                            fontWeight: 600,
                          }}
                        >
                          {t.name} · ₹{t.price}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className={styles.resultFooter}>
                  <div>
                    <strong>Starts ₹{l.startingPrice}</strong>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Reports: {l.reportDelivery}</div>
                  </div>
                  <Link href={`/patient/lab-booking?labId=${l.id}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                    Book Lab Test
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        {hasMore && (
          <div
            ref={sentinelRef}
            style={{ textAlign: 'center', padding: '1rem 0 0.25rem', color: 'var(--text-muted)', fontSize: '0.86rem', fontWeight: 600 }}
          >
            {loadingMore ? 'Loading more labs...' : 'Scroll down to load more labs...'}
          </div>
        )}
      </div>
    </div>
  );
}
