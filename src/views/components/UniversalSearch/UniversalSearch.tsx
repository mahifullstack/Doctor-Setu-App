'use client';

<<<<<<< HEAD
import { useEffect, useId, useRef, useState } from 'react';
=======
import { useEffect, useRef, useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './UniversalSearch.module.css';

interface SearchResults {
  doctors: {
    id: string;
    slug: string;
    name: string;
    specialty: string;
    hospital: string;
    city: string;
    fee: number;
    isVerified: boolean;
  }[];
  labs: {
    id: string;
    slug: string;
    name: string;
    city: string;
    startingPrice: number;
    isVerified: boolean;
  }[];
  departments: {
    id: string;
    slug: string;
    title: string;
    icon: string;
    onlineCount: number;
  }[];
}

export function UniversalSearch() {
<<<<<<< HEAD
  const resultsId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
  const router = useRouter();
  const wrapRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults>({
    doctors: [],
    labs: [],
    departments: [],
  });

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults({ doctors: [], labs: [], departments: [] });
      setOpen(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      setOpen(true);
      fetch(`/api/public/search?q=${encodeURIComponent(trimmed)}`)
        .then((res) => res.json())
        .then((json: { success: boolean; data: SearchResults | null }) => {
          if (json.success && json.data) {
            setResults(json.data);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.doctors.length > 0) {
      setOpen(false);
      router.push(`/doctors/${results.doctors[0].slug}`);
    } else if (results.labs.length > 0) {
      setOpen(false);
      router.push(`/labs/${results.labs[0].slug}`);
    } else {
      setOpen(false);
      router.push('/#doctor-booking');
    }
  };

  const hasAny =
    results.doctors.length > 0 ||
    results.labs.length > 0 ||
    results.departments.length > 0;

  return (
<<<<<<< HEAD
    <div
      className={styles.searchContainer}
      ref={wrapRef}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          inputRef.current?.focus();
          setOpen(false);
        }
      }}
    >
      <form className={styles.searchBar} role="search" onSubmit={handleSearchSubmit}>
=======
    <div className={styles.searchContainer} ref={wrapRef}>
      <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        <span className={styles.searchIcon} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          type="text"
<<<<<<< HEAD
          ref={inputRef}
          aria-label="Search doctors, specialties, symptoms or lab tests"
          aria-controls={open ? resultsId : undefined}
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          className={styles.searchInput}
          placeholder="Search doctors, specialties, symptoms, or lab tests..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim()) setOpen(true);
          }}
        />
        {query && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
        <button type="submit" className={styles.searchBtn}>
          Search
        </button>
      </form>

      {open && (
<<<<<<< HEAD
        <div className={styles.dropdown} id={resultsId}>
          {loading ? (
            <div className={styles.emptyState} role="status">Searching Doctor Setu...</div>
          ) : !hasAny ? (
            <div className={styles.emptyState} role="status">
=======
        <div className={styles.dropdown}>
          {loading ? (
            <div className={styles.emptyState}>Searching Doctor Setu...</div>
          ) : !hasAny ? (
            <div className={styles.emptyState}>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
              No doctors, labs, or departments matched “{query}”.
            </div>
          ) : (
            <>
              {results.departments.length > 0 && (
                <div>
                  <div className={styles.groupTitle}>Departments</div>
                  {results.departments.map((d) => (
                    <Link
                      key={d.id}
                      href="/#doctor-booking"
                      className={styles.resultItem}
                      onClick={() => setOpen(false)}
                    >
                      <div>
                        <div className={styles.resultTitle}>
                          {d.title}
                        </div>
                      </div>
                      <span className={styles.resultTag}>{d.onlineCount} Online</span>
                    </Link>
                  ))}
                </div>
              )}

              {results.doctors.length > 0 && (
                <div>
                  <div className={styles.groupTitle}>Doctors</div>
                  {results.doctors.map((doc) => (
                    <Link
                      key={doc.id}
                      href={`/doctors/${doc.slug}`}
                      className={styles.resultItem}
                      onClick={() => setOpen(false)}
                    >
                      <div>
                        <div className={styles.resultTitle}>
                          {doc.name}
                          {!doc.isVerified && (
                            <span style={{ marginLeft: '0.45rem', fontSize: '0.7rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '0.1rem 0.45rem', borderRadius: '9999px' }}>
                              Unverified
                            </span>
                          )}
                        </div>
                        <div className={styles.resultSub}>
                          {doc.specialty} • {doc.hospital}, {doc.city}
                        </div>
                      </div>
                      <span className={styles.resultTag}>₹{doc.fee} →</span>
                    </Link>
                  ))}
                </div>
              )}

              {results.labs.length > 0 && (
                <div>
                  <div className={styles.groupTitle}>Diagnostic Labs & Tests</div>
                  {results.labs.map((lab) => (
                    <Link
                      key={lab.id}
                      href={`/labs/${lab.slug}`}
                      className={styles.resultItem}
                      onClick={() => setOpen(false)}
                    >
                      <div>
                        <div className={styles.resultTitle}>
                          {lab.name}
                          {!lab.isVerified && (
                            <span style={{ marginLeft: '0.45rem', fontSize: '0.7rem', fontWeight: 700, color: '#b45309', background: '#fef3c7', padding: '0.1rem 0.45rem', borderRadius: '9999px' }}>
                              Unverified
                            </span>
                          )}
                        </div>
                        <div className={styles.resultSub}>{lab.city}</div>
                      </div>
                      <span className={styles.resultTag}>From ₹{lab.startingPrice} →</span>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

