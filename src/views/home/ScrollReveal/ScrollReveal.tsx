'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './ScrollReveal.module.css';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale' | 'zoom';
  delayMs?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'initial' | 'hidden' | 'visible'>('initial');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setState('visible'));
      return () => cancelAnimationFrame(id);
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      const id = requestAnimationFrame(() => setState('visible'));
      return () => cancelAnimationFrame(id);
    }

    const hideId = requestAnimationFrame(() => setState('hidden'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' }
    );

    observer.observe(node);

    return () => {
      cancelAnimationFrame(hideId);
      observer.disconnect();
    };
  }, []);

  const stateClass =
    state === 'hidden'
      ? styles.hidden
      : state === 'visible'
      ? styles.visible
      : '';

  const variantClass =
    variant === 'down'
      ? styles.down
      : variant === 'left'
      ? styles.left
      : variant === 'right'
      ? styles.right
      : variant === 'fade'
      ? styles.fade
      : variant === 'scale'
      ? styles.scale
      : variant === 'zoom'
      ? styles.zoom
      : styles.up;

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${variantClass} ${stateClass} ${className}`.trim()}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};
