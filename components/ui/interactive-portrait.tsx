'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type InteractivePortraitProps = {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
};

/**
 * Architectural 3D-tilt portrait frame with corner registration marks
 * and soft pointer-tracked specular glare.
 * Imperative transforms only — zero React re-renders during pointer movement.
 */
export function InteractivePortrait({
  src,
  alt,
  className,
  objectPosition = '24% 45%',
}: InteractivePortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const activeRef = useRef(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = () => {
    const frame = frameRef.current;
    const img = imgRef.current;
    const glare = glareRef.current;
    if (!frame || !img || !glare) return;

    if (reducedRef.current) {
      frame.style.transform = 'none';
      img.style.transform = 'none';
      glare.style.opacity = '0';
      rafRef.current = 0;
      return;
    }

    const cur = currentRef.current;
    const tgt = targetRef.current;
    cur.x += (tgt.x - cur.x) * 0.16;
    cur.y += (tgt.y - cur.y) * 0.16;

    const rx = (-cur.y * 7).toFixed(2);
    const ry = (cur.x * 8).toFixed(2);
    const tx = (cur.x * 8).toFixed(2);
    const ty = (cur.y * 5).toFixed(2);
    const scale = activeRef.current ? 1.035 : 1;
    const gx = ((cur.x + 0.5) * 100).toFixed(1);
    const gy = ((cur.y + 0.5) * 100).toFixed(1);

    frame.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    img.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    glare.style.background = `radial-gradient(400px circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 58%)`;
    glare.style.opacity = activeRef.current ? '1' : '0';

    const settled =
      Math.abs(tgt.x - cur.x) < 0.001 && Math.abs(tgt.y - cur.y) < 0.001;
    if (!settled || activeRef.current) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = 0;
    }
  };

  const ensureTick = () => {
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  };

  const updatePointer = (clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetRef.current = {
      x: Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5)),
      y: Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5)),
    };
    activeRef.current = true;
    ensureTick();
  };

  return (
    <div
      className={cn('relative select-none', className)}
      style={{ perspective: '1200px' }}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerEnter={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerLeave={() => {
        activeRef.current = false;
        targetRef.current = { x: 0, y: 0 };
        ensureTick();
      }}
    >
      {/* Registration crosshair corners */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-accent/60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-accent/60"
      />

      <div
        ref={frameRef}
        className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-lift will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={1200}
          height={617}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="h-full w-full object-cover will-change-transform"
          style={{ objectPosition }}
        />

        {/* Dynamic soft specular sheen */}
        <div
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-300"
          style={{ opacity: 0 }}
        />

        {/* Subtle bottom vignette for crisp badge legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        {/* Embedded photo tag */}
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-white/95 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef6b5b]" />
            CEG Clock Tower
          </span>
          <span className="rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-white/85 backdrop-blur-md">
            Anna Univ. ’25
          </span>
        </div>
      </div>
    </div>
  );
}
