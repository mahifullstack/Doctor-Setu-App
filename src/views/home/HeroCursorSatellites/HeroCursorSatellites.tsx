'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './HeroCursorSatellites.module.css';

interface HeroCursorSatellitesProps {
  heroRef: React.RefObject<HTMLElement | null>;
  excludeRef?: React.RefObject<HTMLElement | null>;
}

// 3 repeating images from the right side
const TRAIL_IMAGES = [
  '/images/doctor-male.jpg',
  '/images/doctor-female.jpg',
  '/images/live-consult.jpg',
];

// Keep exactly 2 full repeats (3 images x 2 = 6 images) active and 100% crisp!
// When the 3rd repeat enters, the 1st repeat exits with an animated blur and upward fade-out.
const MAX_ACTIVE_IMAGES = 6;
const POOL_SIZE = 14; // Total slots (active + transitioning)
const POOL_ITEMS = Array.from({ length: POOL_SIZE }, (_, i) => i);

const SPAWN_DISTANCE = 38; // Pixels of movement required before spawning the next image
const EXIT_DURATION = 360; // Milliseconds for the retiring image to blur, spin, and fade away
const IDLE_TIMEOUT = 950; // Milliseconds before stationary trail starts retiring from tail

interface SlotState {
  active: boolean;
  isExiting: boolean;
  x: number;
  y: number;
  initialTilt: number;
  imageIndex: number;
  spawnTime: number;
  exitStartTime: number;
}

export const HeroCursorSatellites: React.FC<HeroCursorSatellitesProps> = ({
  heroRef,
  excludeRef,
}) => {
  const [isDesktop, setIsDesktop] = useState(true);

  // References to the pooled DOM nodes and images
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  // State for all pooled slots
  const slots = useRef<SlotState[]>(
    Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      isExiting: false,
      x: 0,
      y: 0,
      initialTilt: 0,
      imageIndex: 0,
      spawnTime: 0,
      exitStartTime: 0,
    }))
  );

  const nextImageIndex = useRef(0);
  const lastSpawnPos = useRef({ x: -999, y: -999 });
  const prevMouseX = useRef(0);
  const velocityX = useRef(0);
  const lastMoveTime = useRef(0);
  const lastIdleRetireTime = useRef(0);
  const isInsideHero = useRef(false);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on desktop pointer devices
    const checkPointer = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth < 1024;
      setIsDesktop(!isTouch && !isSmallScreen);
    };

    checkPointer();
    window.addEventListener('resize', checkPointer);
    return () => window.removeEventListener('resize', checkPointer);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const heroEl = heroRef.current;
    if (!heroEl) return;

    // Retires the oldest active non-exiting image
    const retireOldestActive = (now: number) => {
      let oldestIdx = -1;
      let oldestTime = Infinity;

      for (let i = 0; i < POOL_SIZE; i++) {
        const s = slots.current[i];
        if (s.active && !s.isExiting && s.spawnTime < oldestTime) {
          oldestTime = s.spawnTime;
          oldestIdx = i;
        }
      }

      if (oldestIdx !== -1) {
        slots.current[oldestIdx].isExiting = true;
        slots.current[oldestIdx].exitStartTime = now;
      }
    };

    const spawnNewImage = (x: number, y: number, now: number) => {
      // Count currently active (non-exiting) items
      let activeCount = 0;
      for (let i = 0; i < POOL_SIZE; i++) {
        if (slots.current[i].active && !slots.current[i].isExiting) {
          activeCount++;
        }
      }

      // If we already have 2 full repeats (6 images), retire the 1st one!
      // This ensures 3rd repeat pushes out 1st repeat
      if (activeCount >= MAX_ACTIVE_IMAGES) {
        retireOldestActive(now);
      }

      // Find an available inactive or oldest slot
      let chosenIdx = -1;
      for (let i = 0; i < POOL_SIZE; i++) {
        if (!slots.current[i].active) {
          chosenIdx = i;
          break;
        }
      }

      // If all are occupied, steal the oldest exiting one
      if (chosenIdx === -1) {
        let oldestExitTime = Infinity;
        for (let i = 0; i < POOL_SIZE; i++) {
          if (slots.current[i].exitStartTime < oldestExitTime) {
            oldestExitTime = slots.current[i].exitStartTime;
            chosenIdx = i;
          }
        }
      }

      if (chosenIdx === -1) chosenIdx = 0;

      // Calculate initial tilt based on horizontal velocity
      const tilt = Math.min(Math.max(velocityX.current * 0.45, -18), 18);

      const s = slots.current[chosenIdx];
      s.active = true;
      s.isExiting = false;
      s.x = x;
      s.y = y;
      s.initialTilt = tilt;
      s.imageIndex = nextImageIndex.current;
      s.spawnTime = now;
      s.exitStartTime = 0;

      // Update image src
      const imgEl = imgRefs.current[chosenIdx];
      if (imgEl) {
        imgEl.src = TRAIL_IMAGES[s.imageIndex];
      }

      // Infinite cycle: 0 -> 1 -> 2 -> 0 -> 1 -> 2 ...
      nextImageIndex.current = (nextImageIndex.current + 1) % TRAIL_IMAGES.length;
      lastSpawnPos.current = { x, y };
    };

    // Helper to check if cursor is over excluded elements (right-side collage, search bar, or buttons)
    const isExcluded = (e: MouseEvent): boolean => {
      if (e.target instanceof Element) {
        if (
          e.target.closest(
            'input, button, a, select, textarea, [data-no-trail="true"]'
          )
        ) {
          return true;
        }
      }
      if (!excludeRef?.current) return false;
      const el = excludeRef.current;
      if (e.target instanceof Node && el.contains(e.target)) {
        return true;
      }
      const rect = el.getBoundingClientRect();
      const pad = 16;
      return (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      );
    };

    // Immediately clears all trail images from DOM
    const clearAllTrail = () => {
      for (let i = 0; i < POOL_SIZE; i++) {
        const s = slots.current[i];
        if (s.active) {
          s.active = false;
          s.isExiting = false;
          const el = nodeRefs.current[i];
          if (el) el.style.display = 'none';
        }
      }
      lastSpawnPos.current = { x: -999, y: -999 };
    };

    const handleMouseEnter = (e: MouseEvent) => {
      if (isExcluded(e)) {
        clearAllTrail();
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      isInsideHero.current = true;
      lastMoveTime.current = performance.now();
      lastSpawnPos.current = { x, y };
      prevMouseX.current = x;
    };

    const handleMouseMove = (e: MouseEvent) => {
      // If cursor is over the right-side collage of images, immediately clear & disable trail
      if (isExcluded(e)) {
        clearAllTrail();
        return;
      }

      const rect = heroEl.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;
      const now = performance.now();

      // If we just re-entered active hero area from excluded area
      if (lastSpawnPos.current.x === -999) {
        lastSpawnPos.current = { x: currentX, y: currentY };
        prevMouseX.current = currentX;
        lastMoveTime.current = now;
        isInsideHero.current = true;
        return;
      }

      // Track horizontal velocity for lean animation
      const vx = currentX - prevMouseX.current;
      velocityX.current = vx;
      prevMouseX.current = currentX;

      isInsideHero.current = true;
      lastMoveTime.current = now;

      const dist = Math.hypot(
        currentX - lastSpawnPos.current.x,
        currentY - lastSpawnPos.current.y
      );

      // Spawn new image when cursor travels past distance threshold
      if (dist >= SPAWN_DISTANCE) {
        spawnNewImage(currentX, currentY, now);
      }
    };

    const handleMouseLeave = () => {
      isInsideHero.current = false;
      lastSpawnPos.current = { x: -999, y: -999 };
      const now = performance.now();

      // Trigger exit transition on all active items when leaving hero section
      for (let i = 0; i < POOL_SIZE; i++) {
        const s = slots.current[i];
        if (s.active && !s.isExiting) {
          s.isExiting = true;
          s.exitStartTime = now;
        }
      }
    };

    heroEl.addEventListener('mouseenter', handleMouseEnter);
    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseleave', handleMouseLeave);

    // Render loop (60FPS / 120FPS)
    const renderLoop = (now: number) => {
      // Check for idle mouse: if cursor has stopped for a while, slowly retire oldest images
      const timeSinceMove = now - lastMoveTime.current;
      if (isInsideHero.current && timeSinceMove > IDLE_TIMEOUT) {
        if (now - lastIdleRetireTime.current > 180) {
          retireOldestActive(now);
          lastIdleRetireTime.current = now;
        }
      }

      // Update all DOM elements with dynamic animations
      for (let i = 0; i < POOL_SIZE; i++) {
        const s = slots.current[i];
        const el = nodeRefs.current[i];
        if (!el) continue;

        if (!s.active) {
          el.style.display = 'none';
          continue;
        }

        const age = now - s.spawnTime;

        if (!s.isExiting) {
          // ACTIVE ITEMS (in 1st or 2nd repeat):
          // 1. Elastic spring pop-in (first 140ms)
          let popScale = 1;
          if (age < 140) {
            const t = age / 140;
            popScale = 0.25 + 0.85 * Math.sin(t * Math.PI * 0.5) + 0.12 * Math.sin(t * Math.PI);
          }

          // 2. Harmonic gentle breathing wave & velocity lean
          const waveY = Math.sin((now / 190) + i * 1.4) * 3;
          const waveTilt = s.initialTilt * Math.exp(-age / 400) + Math.cos((now / 220) + i) * 3;
          const breathScale = 1 + 0.03 * Math.sin((now / 160) + i);
          const totalScale = popScale * breathScale;

          // 100% SHARP, CRISP, AND UNBLURRED (blur: 0px, opacity: 1)!
          el.style.display = 'block';
          el.style.transform = `translate3d(${s.x}px, ${(s.y + waveY).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${waveTilt.toFixed(1)}deg) scale(${totalScale.toFixed(2)})`;
          el.style.opacity = '1';
          el.style.filter = 'none';
        } else {
          // EXITING ITEMS (when 3rd repeat enters, retiring the 1st repeat):
          // Smoothly floats upward, tilts, blurs and dissolves away
          const elapsed = now - s.exitStartTime;
          const progress = elapsed / EXIT_DURATION;

          if (progress >= 1.0) {
            s.active = false;
            el.style.display = 'none';
          } else {
            const blurPx = progress * 11;
            const opacity = Math.max(0, 1 - progress);
            const driftY = -progress * 18; // Floats upwards like a cloud
            const exitSpin = s.initialTilt + progress * 14;
            const exitScale = Math.max(0.4, 1 - progress * 0.28);

            el.style.display = 'block';
            el.style.transform = `translate3d(${s.x}px, ${(s.y + driftY).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${exitSpin.toFixed(1)}deg) scale(${exitScale.toFixed(2)})`;
            el.style.opacity = opacity.toFixed(2);
            el.style.filter = `blur(${blurPx.toFixed(1)}px)`;
          }
        }
      }

      animFrameId.current = requestAnimationFrame(renderLoop);
    };

    animFrameId.current = requestAnimationFrame(renderLoop);

    return () => {
      heroEl.removeEventListener('mouseenter', handleMouseEnter);
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isDesktop, heroRef, excludeRef]);

  if (!isDesktop) return null;

  return (
    <div className={styles.trailContainer} aria-hidden="true">
      {POOL_ITEMS.map((i) => (
        <div
          key={i}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
          className={styles.trailNode}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            src={TRAIL_IMAGES[0]}
            alt=""
            className={styles.trailImg}
          />
        </div>
      ))}
    </div>
  );
};
