'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { heroStats, profile } from '@/lib/data';
import { InteractivePortrait } from '@/components/ui/interactive-portrait';

const TopographyCanvas = dynamic(
  () =>
    import('@/components/ui/topography-canvas').then((m) => m.TopographyCanvas),
  { ssr: false, loading: () => null }
);

export function Hero() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setRevealed(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="intro"
      className="relative overflow-hidden border-b border-line pt-16"
    >
      <TopographyCanvas />

      {/* Gentle bottom fade into canvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-site px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-20">
        {/* Top meta bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper/85">
              {profile.openTo}
            </span>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.08em] text-muted md:inline">
            {profile.coordinates} · {profile.location}
          </span>
        </div>

        {/* Main asymmetric split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">
              <span>00 / Software Engineer &amp; Educator</span>
            </p>

            {/* Calligraphic signature reveal */}
            <div className="mt-2 overflow-hidden">
              <span
                className="inline-block font-script text-script-xl text-accent"
                style={{
                  clipPath: revealed ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                  opacity: revealed ? 1 : 0,
                  transition:
                    'clip-path 1.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
                }}
              >
                {profile.name}
              </span>
            </div>

            <h1 className="mt-3 max-w-2xl font-display text-display-lg tracking-tight text-paper">
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.7] text-muted md:text-[17px]">
              {profile.tagline}
            </p>

            {/* Primary CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
              >
                Explore work
                <ArrowDownRight size={14} strokeWidth={2} aria-hidden />
              </a>

              <a
                href="#lab"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-canvas"
              >
                Try OS &amp; Solver Lab
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 font-mono text-xs font-medium text-paper transition-all duration-200 hover:border-paper/35"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-accent" aria-hidden />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-muted" aria-hidden />
                    {profile.email}
                  </>
                )}
              </button>
            </div>

            {/* Secondary profile links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-paper"
              >
                GitHub <ArrowUpRight size={12} aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-paper"
              >
                LinkedIn <ArrowUpRight size={12} aria-hidden />
              </a>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-paper"
              >
                LeetCode <ArrowUpRight size={12} aria-hidden />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-lg lg:ml-auto lg:mr-0">
              <InteractivePortrait
                src="/content.jpg"
                alt={`${profile.name} standing in front of the College of Engineering Guindy red-brick clock tower`}
                objectPosition="24% 45%"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span>Fig. 01 — CEG, Chennai</span>
                <span>Tilt with cursor</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Credentials strip */}
        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 md:mt-16 lg:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {s.label}
              </dt>
              <dd className="mt-1.5 font-display text-lg font-semibold tracking-tight text-paper md:text-xl">
                {s.value}
              </dd>
              <p className="mt-0.5 text-xs text-muted">{s.sub}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
