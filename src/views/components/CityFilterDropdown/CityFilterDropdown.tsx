'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import styles from './CityFilterDropdown.module.css';

interface CityFilterDropdownProps {
  cities: string[];
  value: string;
  onChange: (nextCity: string) => void;
  allCitiesLabel: string;
  searchPlaceholder: string;
  noMatchLabel: string;
  translateCity?: (city: string) => string;
}

export const CityFilterDropdown: React.FC<CityFilterDropdownProps> = ({
  cities,
  value,
  onChange,
  allCitiesLabel,
  searchPlaceholder,
  noMatchLabel,
  translateCity,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const selectedLabel = useMemo(() => {
    if (value === 'all') return allCitiesLabel;
    const found = cities.find((c) => c.toLowerCase() === value.toLowerCase());
    if (!found) return allCitiesLabel;
    return translateCity ? translateCity(found) : found;
  }, [value, cities, allCitiesLabel, translateCity]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter((c) => {
      const display = translateCity ? translateCity(c) : c;
      return c.toLowerCase().includes(q) || display.toLowerCase().includes(q);
    });
  }, [cities, query, translateCity]);

  const showAllOption =
    !query.trim() || allCitiesLabel.toLowerCase().includes(query.trim().toLowerCase());

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        type="button"
        className={styles.triggerBtn}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={styles.triggerLabel}>{selectedLabel}</span>
        <span className={styles.chevron}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className={styles.dropdownPanel}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />

          <div className={styles.optionsList} role="listbox">
            {showAllOption && (
              <button
                type="button"
                role="option"
                aria-selected={value === 'all'}
                className={`${styles.optionBtn} ${
                  value === 'all' ? styles.optionBtnActive : ''
                }`}
                onClick={() => {
                  onChange('all');
                  setOpen(false);
                  setQuery('');
                }}
              >
                <span>{allCitiesLabel}</span>
                {value === 'all' && <span>✓</span>}
              </button>
            )}

            {filteredCities.map((c) => {
              const lower = c.toLowerCase();
              const isSelected = value.toLowerCase() === lower;
              const label = translateCity ? translateCity(c) : c;
              return (
                <button
                  key={c}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`${styles.optionBtn} ${
                    isSelected ? styles.optionBtnActive : ''
                  }`}
                  onClick={() => {
                    onChange(lower);
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  <span>{label}</span>
                  {isSelected && <span>✓</span>}
                </button>
              );
            })}

            {!showAllOption && filteredCities.length === 0 && (
              <div className={styles.emptyText}>{noMatchLabel}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
