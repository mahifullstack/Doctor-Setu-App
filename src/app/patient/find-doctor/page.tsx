'use client';

<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Doctor } from '@/models';
import { useInfiniteScroll } from '@/lib/useInfiniteScroll';
import { CityFilterDropdown } from '@/views/components/CityFilterDropdown/CityFilterDropdown';
import styles from '@/views/panel/Panel.module.css';

interface DeptOption {
  id: string;
  name: string;
  slug: string;
}

export default function PatientFindDoctorPage() {
  const [q, setQ] = useState('');
  const [verified, setVerified] = useState<'all' | 'verified' | 'unverified'>('all');
  const [department, setDepartment] = useState('all');
  const [city, setCity] = useState('all');
  const [consultType, setConsultType] = useState<'all' | 'clinic' | 'online'>('all');
  const [availableToday, setAvailableToday] = useState(false);
  const [maxFee, setMaxFee] = useState('0');
  const [minRating, setMinRating] = useState('0');
  const [sort, setSort] = useState('recommended');

  const [departments, setDepartments] = useState<DeptOption[]>([]);
  const [allCities, setAllCities] = useState<string[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    fetch('/api/departments')
      .then((res) => res.json())
      .then((json: { success: boolean; data: DeptOption[] | null }) => {
        if (json.success && json.data) setDepartments(json.data);
      })
      .catch(() => {});

    fetch('/api/public/doctors?limit=24')
      .then((res) => res.json())
      .then((json: { success: boolean; data: { doctors: Doctor[] } | null }) => {
        if (json.success && json.data?.doctors) {
          const uniqueCities = Array.from(
            new Set(json.data.doctors.map((d) => d.city.trim()).filter(Boolean))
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
      department,
      city,
      consultType,
      availableToday: String(availableToday),
      maxFee,
      minRating,
      sort,
      limit: '6',
    });
    return params.toString();
  }, [q, verified, department, city, consultType, availableToday, maxFee, minRating, sort]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      fetch(`/api/public/doctors?${queryParams}&page=1`)
        .then((res) => res.json())
        .then((json: { success: boolean; data: { doctors: Doctor[]; total: number } | null }) => {
          if (!active) return;
          if (json.success && json.data) {
            setDoctors(json.data.doctors);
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

  const hasMore = doctors.length < total;

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setLoadingMore(true);
    fetch(`/api/public/doctors?${queryParams}&page=${nextPage}`)
      .then((res) => res.json())
      .then((json: { success: boolean; data: { doctors: Doctor[]; total: number } | null }) => {
        if (json.success && json.data) {
          setDoctors((prev) => {
            const seen = new Set(prev.map((d) => d.id));
            const next = json.data!.doctors.filter((d) => !seen.has(d.id));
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
    department !== 'all' ||
    city !== 'all' ||
    consultType !== 'all' ||
    availableToday ||
    maxFee !== '0' ||
    minRating !== '0' ||
    sort !== 'recommended';

  const resetFilters = () => {
    setQ('');
    setVerified('all');
    setDepartment('all');
    setCity('all');
    setConsultType('all');
    setAvailableToday(false);
    setMaxFee('0');
    setMinRating('0');
    setSort('recommended');
  };
=======
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Doctor } from '@/models';
import styles from '@/views/panel/Panel.module.css';

export default function PatientFindDoctorPage() {
  const [q, setQ] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/public/doctors?q=${encodeURIComponent(q)}&limit=12`)
        .then((res) => res.json())
        .then((json: { success: boolean; data: { doctors: Doctor[] } | null }) => {
          if (json.success && json.data) setDoctors(json.data.doctors);
          setLoading(false);
        });
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  return (
    <div>
      <div className={styles.pageHeader}>
<<<<<<< HEAD
        <div>
          <h1 className={styles.pageTitle}>Find a Doctor</h1>
          <p className={styles.pageSubtitle}>
            Search and filter specialists by verification, category, city, fee, rating, and availability.
          </p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.toolbar}>
          <input
            className={styles.input}
            style={{ flex: '1 1 250px' }}
            placeholder="Search by doctor name, speciality, clinic, city, or symptom..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            suppressHydrationWarning
          />
          <select
            className={styles.select}
            value={verified}
            onChange={(e) => setVerified(e.target.value as 'all' | 'verified' | 'unverified')}
            aria-label="Filter by verification"
            suppressHydrationWarning
          >
            <option value="all">All Doctors</option>
            <option value="verified">Verified Only</option>
            <option value="unverified">Not Verified</option>
          </select>
          <select
            className={styles.select}
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Filter by category"
            suppressHydrationWarning
          >
            <option value="all">All Categories</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.slug}>
                {dept.name}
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
            value={consultType}
            onChange={(e) => setConsultType(e.target.value as 'all' | 'clinic' | 'online')}
            aria-label="Filter by consultation mode"
            suppressHydrationWarning
          >
            <option value="all">Any Mode</option>
            <option value="clinic">In-Clinic Visit</option>
            <option value="online">Video Consult</option>
          </select>
          <select
            className={styles.select}
            value={maxFee}
            onChange={(e) => setMaxFee(e.target.value)}
            aria-label="Filter by max fee"
            suppressHydrationWarning
          >
            <option value="0">Any Fee</option>
            <option value="500">Under ₹500</option>
            <option value="1000">Under ₹1,000</option>
            <option value="1500">Under ₹1,500</option>
          </select>
          <select
            className={styles.select}
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            aria-label="Filter by minimum rating"
            suppressHydrationWarning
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
            aria-label="Sort doctors"
            suppressHydrationWarning
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="fee_asc">Sort: Fee Low to High</option>
            <option value="fee_desc">Sort: Fee High to Low</option>
            <option value="experience">Sort: Most Experienced</option>
          </select>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={availableToday}
              onChange={(e) => setAvailableToday(e.target.checked)}
              suppressHydrationWarning
            />
            <span>Available Today</span>
          </label>
          {hasFilters && (
            <button type="button" className={styles.btn} onClick={resetFilters} suppressHydrationWarning>
              Reset
            </button>
          )}
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {loading ? 'Searching...' : `${total} doctor${total === 1 ? '' : 's'}`}
          </span>
        </div>
=======
        <h1 className={styles.pageTitle}>Find a Verified Doctor</h1>
      </div>

      <div className={styles.card}>
        <input
          className={styles.input}
          style={{ width: '100%', maxWidth: '480px', marginBottom: '1rem' }}
          placeholder="Search by doctor name, speciality, clinic, or symptom..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

        {loading ? (
          <p>Searching...</p>
        ) : doctors.length === 0 ? (
<<<<<<< HEAD
          <p style={{ color: 'var(--text-muted)' }}>No doctors match your selected filters.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: '1rem' }}>
            {doctors.map((d) => (
              <div
                key={d.id}
                className={styles.resultCard}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{d.name}</div>
                    <span className={`${styles.pill} ${d.isVerified ? styles.pillApproved : styles.pillPending}`}>
                      {d.isVerified ? '✓ Verified' : 'Not Verified'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--primary-green-dark)', fontWeight: 600 }}>
                    {d.specialty} • {d.experienceYears} yrs exp
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {d.hospital} • {d.city}
                  </div>
                  <div style={{ fontSize: '0.83rem', marginTop: '0.35rem' }}>
                    ⭐ {d.rating.toFixed(1)} ({d.reviewsCount} reviews) • Next Slot: <strong>{d.nextSlotTime}</strong>
                  </div>
                </div>
                <div className={styles.resultFooter}>
=======
          <p style={{ color: 'var(--text-muted)' }}>No doctors found.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {doctors.map((d) => (
              <div key={d.id} style={{ border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{d.name}</div>
                <div style={{ fontSize: '0.86rem', color: 'var(--primary-green-dark)', fontWeight: 600 }}>{d.specialty}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{d.hospital} • {d.city}</div>
                <div style={{ fontSize: '0.84rem', marginTop: '0.4rem' }}>Next Slot: <strong>{d.nextSlotTime}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
                  <strong>₹{d.consultationFee}</strong>
                  <Link href={`/patient/book?doctorId=${d.id}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
<<<<<<< HEAD
        {hasMore && (
          <div
            ref={sentinelRef}
            style={{ textAlign: 'center', padding: '1rem 0 0.25rem', color: 'var(--text-muted)', fontSize: '0.86rem', fontWeight: 600 }}
          >
            {loadingMore ? 'Loading more doctors...' : 'Scroll down to load more doctors...'}
          </div>
        )}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      </div>
    </div>
  );
}
<<<<<<< HEAD
=======

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
