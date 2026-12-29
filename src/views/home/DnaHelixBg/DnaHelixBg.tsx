'use client';

import React, { useEffect, useRef } from 'react';
import styles from './DnaHelixBg.module.css';

interface BasePairDraw {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  avgZ: number;
}

export const DnaHelixBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let phase = 0;

    // Subtle floating ambient particles for 3D depth
    const dust = Array.from({ length: 24 }, (_, i) => ({
      u: ((i * 73) % 100) / 100,
      v: ((i * 41) % 100) / 100,
      size: 1.8 + (i % 4) * 1.1,
      speed: 0.008 + (i % 5) * 0.003,
      depth: 0.3 + ((i * 19) % 10) / 14,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 320);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSphere = (
      x: number,
      y: number,
      radius: number,
      depthNorm: number,
      isPrimary: boolean
    ) => {
      const alpha = 0.24 + depthNorm * 0.68;

      // Soft ambient glow halo on closer nodes
      if (depthNorm > 0.55) {
        const glow = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius * 2.2);
        glow.addColorStop(0, isPrimary ? `rgba(59, 130, 86, ${0.22 * depthNorm})` : `rgba(90, 154, 115, ${0.18 * depthNorm})`);
        glow.addColorStop(1, 'rgba(59, 130, 86, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D shaded radial sphere gradient (existing DoctorSetu green palette)
      const grad = ctx.createRadialGradient(
        x - radius * 0.34,
        y - radius * 0.34,
        radius * 0.08,
        x,
        y,
        radius
      );

      if (isPrimary) {
        grad.addColorStop(0, `rgba(217, 236, 223, ${alpha})`);
        grad.addColorStop(0.32, `rgba(59, 130, 86, ${alpha})`);
        grad.addColorStop(1, `rgba(36, 84, 55, ${alpha})`);
      } else {
        grad.addColorStop(0, `rgba(238, 246, 240, ${alpha})`);
        grad.addColorStop(0.35, `rgba(90, 154, 115, ${alpha})`);
        grad.addColorStop(1, `rgba(47, 107, 70, ${alpha})`);
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Crisp specular highlight
      ctx.fillStyle = `rgba(255, 255, 255, ${0.28 + depthNorm * 0.5})`;
      ctx.beginPath();
      ctx.arc(x - radius * 0.32, y - radius * 0.32, Math.max(1.2, radius * 0.24), 0, Math.PI * 2);
      ctx.fill();
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 700;
      const helixLen = Math.hypot(width, height) * 1.18;
      const halfLen = helixLen / 2;
      const cx = width * 0.5;
      const cy = height * 0.5;
      // Diagonal "cross-side" sweep across the hero
      const angle = isMobile ? -0.62 : -0.34;
      const radiusAmp = isMobile ? Math.min(width * 0.24, 105) : Math.min(height * 0.24, 148);
      const spacing = isMobile ? 38 : 44;
      const count = Math.ceil(helixLen / spacing);
      const twistFreq = (Math.PI * 2) / (isMobile ? 420 : 540);
      const baseRadius = isMobile ? 6.2 : 9.5;

      // Ambient drifting particles
      for (const p of dust) {
        const px = ((p.u + timeSec * p.speed) % 1) * width;
        const py = p.v * height + Math.sin(timeSec * 0.7 + p.u * 12) * 14;
        ctx.fillStyle = `rgba(59, 130, 86, ${0.08 + p.depth * 0.1})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      // Compute 3D coordinates for every base pair along the diagonal axis
      const pairs: BasePairDraw[] = [];
      for (let i = 0; i <= count; i++) {
        const lx = -halfLen + i * spacing;
        const theta = lx * twistFreq - phase;

        // Subtle organic wave along the spine
        const spineWave = Math.sin(lx * 0.0038 + timeSec * 0.45) * 14;

        const z1 = Math.sin(theta);
        const y1 = spineWave + Math.cos(theta) * radiusAmp * (1 + z1 * 0.16);

        const z2 = Math.sin(theta + Math.PI);
        const y2 = spineWave + Math.cos(theta + Math.PI) * radiusAmp * (1 + z2 * 0.16);

        pairs.push({
          x1: lx,
          y1,
          z1,
          x2: lx,
          y2,
          z2,
          avgZ: (z1 + z2) * 0.5,
        });
      }

      // Draw smooth backbone curves using depth-tinted segments for real 3D twist illusion
      for (let i = 0; i < pairs.length - 1; i++) {
        const a = pairs[i];
        const b = pairs[i + 1];

        const drawSeg = (
          x1: number,
          y1: number,
          x2: number,
          y2: number,
          zAvg: number,
          isPrimary: boolean
        ) => {
          const depthNorm = (zAvg + 1) * 0.5;
          const lw = (isMobile ? 2.6 : 4) + depthNorm * (isMobile ? 3.2 : 5.2);
          const alpha = 0.18 + depthNorm * 0.56;
          ctx.strokeStyle = isPrimary
            ? `rgba(36, 84, 55, ${alpha})`
            : `rgba(90, 154, 115, ${alpha * 0.92})`;
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        };

        // Always draw the deeper strand segment behind the closer one
        const segZ1 = (a.z1 + b.z1) * 0.5;
        const segZ2 = (a.z2 + b.z2) * 0.5;

        if (segZ1 <= segZ2) {
          drawSeg(a.x1, a.y1, b.x1, b.y1, segZ1, true);
        } else {
          drawSeg(a.x2, a.y2, b.x2, b.y2, segZ2, false);
        }
      }

      // Draw connecting base-pair rungs with 3D gradient & split midpoint dot
      for (const p of pairs) {
        const edgeFade = Math.max(0, 1 - Math.abs(p.x1) / (halfLen * 1.04));
        const d1 = (p.z1 + 1) * 0.5;
        const d2 = (p.z2 + 1) * 0.5;
        const rungDepth = (d1 + d2) * 0.5;
        const midY = (p.y1 + p.y2) * 0.5;

        const rGrad = ctx.createLinearGradient(p.x1, p.y1, p.x2, p.y2);
        rGrad.addColorStop(0, `rgba(36, 84, 55, ${(0.18 + d1 * 0.38) * edgeFade})`);
        rGrad.addColorStop(0.5, `rgba(217, 236, 223, ${(0.28 + rungDepth * 0.32) * edgeFade})`);
        rGrad.addColorStop(1, `rgba(90, 154, 115, ${(0.18 + d2 * 0.38) * edgeFade})`);

        ctx.strokeStyle = rGrad;
        ctx.lineWidth = (isMobile ? 2 : 3.1) + rungDepth * 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x1, p.y1);
        ctx.lineTo(p.x2, p.y2);
        ctx.stroke();

        // Subtle base-pair center bridge joint
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.35 + rungDepth * 0.4) * edgeFade})`;
        ctx.beginPath();
        ctx.arc(p.x1, midY, isMobile ? 1.5 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw front strand segments on top of rungs for convincing 3D over/under weave
      for (let i = 0; i < pairs.length - 1; i++) {
        const a = pairs[i];
        const b = pairs[i + 1];
        const segZ1 = (a.z1 + b.z1) * 0.5;
        const segZ2 = (a.z2 + b.z2) * 0.5;

        const drawSeg = (
          x1: number,
          y1: number,
          x2: number,
          y2: number,
          zAvg: number,
          isPrimary: boolean
        ) => {
          const depthNorm = (zAvg + 1) * 0.5;
          const lw = (isMobile ? 2.6 : 4) + depthNorm * (isMobile ? 3.2 : 5.2);
          const alpha = 0.22 + depthNorm * 0.62;
          ctx.strokeStyle = isPrimary
            ? `rgba(36, 84, 55, ${alpha})`
            : `rgba(90, 154, 115, ${alpha * 0.95})`;
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        };

        if (segZ1 > segZ2) {
          drawSeg(a.x1, a.y1, b.x1, b.y1, segZ1, true);
        } else {
          drawSeg(a.x2, a.y2, b.x2, b.y2, segZ2, false);
        }
      }

      // Z-sort every nucleotide sphere so closer spheres sit sharply in front
      const spheres = pairs
        .flatMap((p) => [
          { x: p.x1, y: p.y1, z: p.z1, isPrimary: true },
          { x: p.x2, y: p.y2, z: p.z2, isPrimary: false },
        ])
        .sort((a, b) => a.z - b.z);

      for (const s of spheres) {
        const depthNorm = (s.z + 1) * 0.5;
        const r = baseRadius * (0.58 + depthNorm * 0.72);
        drawSphere(s.x, s.y, r, depthNorm, s.isPrimary);
      }

      ctx.restore();
    };

    resize();
    drawFrame(0);

    const onResize = () => {
      resize();
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    window.addEventListener('resize', onResize);

    if (prefersReduced) {
      return () => {
        window.removeEventListener('resize', onResize);
      };
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 }
          )
        : null;

    observer?.observe(canvas);

    const onVisChange = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisChange);

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        // Smooth 3D axial rotation + slow diagonal drift
        phase += dt * 0.85;
        drawFrame(now * 0.001);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisChange);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className={styles.dnaLayer} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.dnaCanvas} />
    </div>
  );
};
