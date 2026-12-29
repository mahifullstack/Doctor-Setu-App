'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { Speciality } from '@/models';
import { BROWSE_SPECIALTIES, SpecialtyIcon } from './specialtyData';
import styles from './BrowseSpecialties.module.css';

interface BrowseSpecialtiesProps {
  specialities?: Speciality[];
}

export const BrowseSpecialties: React.FC<BrowseSpecialtiesProps> = ({
  specialities = [],
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const items = useMemo(() => {
    return BROWSE_SPECIALTIES.map((spec) => {
      const match = specialities.find(
        (d) =>
          d.slug.toLowerCase() === spec.slug.toLowerCase() ||
          spec.keywords.some(
            (kw) =>
              d.title.toLowerCase().includes(kw) ||
              d.slug.toLowerCase().includes(kw)
          )
      );
      return {
        ...spec,
        doctorsCount: match?.doctorsCount ?? 0,
      };
    });
  }, [specialities]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${inView ? styles.sectionVisible : ''}`}
      id="browse-specialties"
      aria-label="Browse by Specialties"
    >
      <div className="container">
        <h2 className={styles.heading}>Browse by Specialties</h2>

        <div className={styles.grid}>
          {items.map((item, idx) => (
            <Link
              key={item.id}
              href="/doctors"
              className={styles.card}
              style={{ '--card-i': idx } as React.CSSProperties}
              title={item.name}
            >
              <span className={styles.iconTile}>
                <SpecialtyIcon id={item.id} />
              </span>
              <span className={styles.name}>{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
