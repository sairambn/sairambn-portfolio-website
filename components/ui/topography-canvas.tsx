'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Pulse = { x: number; y: number; born: number };

/**
 * Dual-theme interactive topographic field canvas.
 * Adapts smoothly to light alabaster (terracotta contour dots) and
 * dark obsidian (warm brass topographic terrain).
 * Respects prefers-reduced-motion and pauses when scrolled offscreen.
 */
export function TopographyCanvas({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let visible = true;
    let running = true;

    const pointer = { x: -999, y: -999, tx: -999, ty: -999, active: false };
    const pulses: Pulse[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const toLocal = (cx: number, cy: number) => {
      const r = container.getBoundingClientRect();
      return { x: cx - r.left, y: cy - r.top };
    };

    const onMove = (e: PointerEvent) => {
      const p = toLocal(e.clientX, e.clientY);
      pointer.tx = p.x;
      pointer.ty = p.y;
      pointer.active = true;
    };

    const onDown = (e: PointerEvent) => {
      const p = toLocal(e.clientX, e.clientY);
      if (p.y >= 0 && p.y <= height) {
        pulses.push({ x: p.x, y: p.y, born: time });
        if (pulses.length > 4) pulses.shift();
      }
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const drawFrame = () => {
      if (!running) return;
      if (!visible) {
        raf = requestAnimationFrame(drawFrame);
        return;
      }

      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      if (!reduced) time += 0.016;

      if (!pointer.active) {
        pointer.tx = width * (0.58 + Math.sin(time * 0.28) * 0.14);
        pointer.ty = height * (0.45 + Math.cos(time * 0.22) * 0.1);
      }

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      while (pulses.length > 0 && time - pulses[0].born > 2.4) {
        pulses.shift();
      }

      const spacing = width < 640 ? 34 : 38;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const influence = width < 640 ? 180 : 250;

      // Soft ambient radial glow following pointer
      const glow = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        influence * 1.4
      );
      if (isDark) {
        glow.addColorStop(0, 'rgba(224, 169, 109, 0.11)');
        glow.addColorStop(0.5, 'rgba(224, 169, 109, 0.03)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        glow.addColorStop(0, 'rgba(182, 61, 45, 0.065)');
        glow.addColorStop(0.55, 'rgba(29, 78, 216, 0.02)');
        glow.addColorStop(1, 'rgba(250,249,246,0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural wave field of precision dots & contour dashes
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing;

          const wave =
            Math.sin(c * 0.34 + time * 1.1) *
              Math.cos(r * 0.28 - time * 0.75) *
              0.5 +
            0.5;

          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const dist = Math.hypot(dx, dy);

          let lift = 0;
          let heat = 0;
          if (dist < influence) {
            const t = 1 - dist / influence;
            const s = t * t * (3 - 2 * t);
            lift = s * 10;
            heat = s;
          }

          for (let i = 0; i < pulses.length; i++) {
            const p = pulses[i];
            const age = time - p.born;
            const ring = age * 210;
            const pd = Math.hypot(bx - p.x, by - p.y);
            const band = Math.abs(pd - ring);
            if (band < 48) {
              const f = (1 - band / 48) * (1 - age / 2.4);
              lift += f * 9;
              heat = Math.max(heat, f);
            }
          }

          const y = by - wave * 6 - lift;
          const radius = 1 + wave * 0.65 + heat * 1.65;

          ctx.beginPath();
          ctx.arc(bx, y, radius, 0, Math.PI * 2);

          if (isDark) {
            const alpha = 0.08 + wave * 0.1 + heat * 0.55;
            ctx.fillStyle =
              heat > 0.28
                ? `rgba(224, 169, 109, ${Math.min(0.85, alpha)})`
                : `rgba(244, 241, 235, ${alpha * 0.75})`;
          } else {
            const alpha = 0.07 + wave * 0.08 + heat * 0.52;
            ctx.fillStyle =
              heat > 0.28
                ? `rgba(182, 61, 45, ${Math.min(0.75, alpha)})`
                : `rgba(18, 20, 26, ${alpha * 0.75})`;
          }
          ctx.fill();
        }
      }

      if (!reduced) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
