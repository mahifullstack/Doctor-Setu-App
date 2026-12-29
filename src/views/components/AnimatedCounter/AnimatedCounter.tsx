'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
  className?: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  useGrouping: boolean;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9.-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numPart, suffix] = match;
  const cleaned = numPart.replace(/,/g, '');
  const target = Number(cleaned);
  if (!Number.isFinite(target)) return null;
  const decimals = cleaned.includes('.') ? cleaned.split('.')[1].length : 0;
  return {
    prefix,
    target,
    decimals,
    useGrouping: numPart.includes(','),
    suffix,
  };
}

function formatMetric(num: number, parsed: ParsedMetric): string {
  const formatted = parsed.useGrouping
    ? num.toLocaleString('en-US', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      })
    : num.toFixed(parsed.decimals);
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  durationMs = 1100,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const node = ref.current;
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
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const parsed = parseMetric(value);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!parsed || prefersReduced) {
      const id = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.target * eased;
      setDisplayValue(progress >= 1 ? value : formatMetric(current, parsed));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};
