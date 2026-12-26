'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  FileSpreadsheet,
  GitPullRequest,
  MapPin,
  Phone,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { ProjectVisualId } from '@/lib/data';

function TimetablePreview() {
  const days = ['MON', 'TUE', 'WED', 'THU'];
  const cells = [
    ['OS', 'ML', 'LAB', 'DSA'],
    ['DBMS', 'OS', 'LAB', 'CLOUD'],
    ['DSA', 'MATH', 'OS', 'ML'],
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Dept. Matrix · Sec A
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 size={11} aria-hidden /> 0 conflicts
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {days.map((d) => (
          <div
            key={d}
            className="text-center font-mono text-[9px] font-medium tracking-[0.1em] text-muted"
          >
            {d}
          </div>
        ))}
        {cells.flat().map((label, i) => {
          const isAccent = label === 'OS' || label === 'DSA';
          const isLab = label === 'LAB';
          return (
            <div
              key={`${label}-${i}`}
              className={`flex h-9 items-center justify-center rounded-lg border font-mono text-[10px] font-semibold transition-transform duration-300 group-hover:scale-[1.03] ${
                isAccent
                  ? 'border-accent/40 bg-accent/15 text-accent'
                  : isLab
                  ? 'border-accent-2/35 bg-accent-2/10 text-accent-2'
                  : 'border-line bg-surface text-paper/80'
              }`}
              style={{ transitionDelay: `${(i % 4) * 25}ms` }}
            >
              {label}
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[9px] text-muted">
        <span>Teachers: 12 · Rooms: 6</span>
        <span className="text-paper/70">Export CSV ↗</span>
      </div>
    </div>
  );
}

function ResultsPreview() {
  const bars = [
    { sub: 'OS', pct: 96, color: 'bg-accent' },
    { sub: 'DSA', pct: 91, color: 'bg-accent-2' },
    { sub: 'ML', pct: 94, color: 'bg-accent' },
    { sub: 'DBMS', pct: 88, color: 'bg-paper/60' },
    { sub: 'CN', pct: 92, color: 'bg-accent-2' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Cohort Pass Rate
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-paper border border-line">
          <FileSpreadsheet size={11} className="text-emerald-600 dark:text-emerald-400" aria-hidden />
          XLSX Ready
        </span>
      </div>

      <div className="mt-3 flex h-28 items-end justify-between gap-2.5 px-1">
        {bars.map((b, i) => (
          <div key={b.sub} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="font-mono text-[9px] font-medium text-muted">
              {b.pct}%
            </span>
            <div className="relative h-20 w-full overflow-hidden rounded-t-md bg-line/60">
              <div
                className={`absolute inset-x-0 bottom-0 rounded-t-md transition-all duration-500 ${b.color}`}
                style={{
                  height: `${b.pct}%`,
                  transitionDelay: `${i * 50}ms`,
                }}
              />
            </div>
            <span className="font-mono text-[9px] font-semibold text-paper/80">
              {b.sub}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line/80 pt-2 font-mono text-[9px] text-muted">
        <span>FRONT + MARK sheets</span>
        <span className="font-semibold text-accent">1-pass export</span>
      </div>
    </div>
  );
}

function PaperwhitePreview() {
  const [split, setSplit] = useState(50);

  return (
    <div
      className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 select-none"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left checkerboard (original transparent/raw) */}
      <div className="checker-bg absolute inset-0" />
      {/* Right pure white output */}
      <div
        className="absolute inset-y-0 right-0 bg-white"
        style={{ left: `${split}%` }}
      />
      {/* Stylized minimal object silhouette */}
      <div className="pointer-events-none relative z-10 flex h-full items-center justify-center pb-5">
        <div className="flex flex-col items-center">
          <div className="h-3.5 w-7 rounded-t-sm bg-paper/90 dark:bg-[#1e222b]" />
          <div className="h-16 w-14 rounded-xl bg-gradient-to-br from-accent to-accent/70 shadow-lg" />
        </div>
      </div>
      {/* Divider line */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-accent"
        style={{ left: `${split}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-accent text-[9px] font-bold text-white shadow">
          ↔
        </div>
      </div>
      {/* Native accessible drag slider overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        aria-label="Slide to compare raw background and pure white output"
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
      <div className="pointer-events-none absolute left-2.5 top-2.5 z-20 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9px] text-white backdrop-blur-sm">
        RAW
      </div>
      <div className="pointer-events-none absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded bg-white/95 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#12141a] shadow-sm">
        <Sparkles size={9} className="text-accent" aria-hidden /> #FFFFFF
      </div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[9px] text-white/90 backdrop-blur-sm">
        Drag to compare · Local-only
      </div>
    </div>
  );
}

function HackathonPreview() {
  const prs = [
    { team: 'Team Alpha', id: '#42', status: 'Merged' },
    { team: 'Neural Nine', id: '#41', status: 'Verified' },
    { team: 'ByteForge', id: '#40', status: 'Merged' },
  ];

  return (
    <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          <GitPullRequest size={12} className="text-accent" aria-hidden />
          PR Feed
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-medium text-emerald-700 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Live Event
        </span>
      </div>

      <div className="space-y-1.5">
        {prs.map((pr) => (
          <div
            key={pr.id}
            className="flex items-center justify-between rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px]"
          >
            <span className="font-medium text-paper">{pr.team}</span>
            <span className="flex items-center gap-2">
              <span className="text-muted">{pr.id}</span>
              <span className="rounded bg-accent-2/10 px-1.5 py-0.5 text-[9px] font-medium text-accent-2">
                {pr.status}
              </span>
            </span>
          </div>
        ))}
      </div>

      <p className="font-mono text-[9px] text-muted">
        Team allocation → GitHub PR judging
      </p>
    </div>
  );
}

function FitnessPreview() {
  return (
    <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-400">
          <Star size={11} fill="currentColor" aria-hidden />
          4.9 Rating
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          SSR · Local SEO
        </span>
      </div>

      <div className="rounded-xl border border-line bg-surface p-3 shadow-sm">
        <p className="font-display text-sm font-semibold text-paper">
          Total Fitness Studio
        </p>
        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
          <MapPin size={10} className="text-accent" aria-hidden />
          Verified Local Business
        </p>
        <div className="mt-2.5 flex gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2.5 py-1 font-mono text-[9px] font-medium text-canvas">
            <Phone size={9} aria-hidden /> Call
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] font-medium text-emerald-700 dark:text-emerald-400">
            WhatsApp
          </span>
        </div>
      </div>

      <p className="font-mono text-[9px] text-muted">
        Fast mobile load · Live inquiries
      </p>
    </div>
  );
}

function NaiyapudaiPreview() {
  return (
    <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-2/70 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          <TrendingUp size={12} className="text-accent" aria-hidden />
          Search Visibility
        </span>
        <span className="font-mono text-[9px] text-accent">Tamil Nadu</span>
      </div>

      <div className="relative h-20 w-full">
        <svg
          viewBox="0 0 240 80"
          className="h-full w-full overflow-visible"
          aria-hidden
        >
          <defs>
            <linearGradient id="seoGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 68 Q 35 60 65 54 T 130 34 T 190 22 T 235 8 L 235 80 L 0 80 Z"
            fill="url(#seoGrad)"
          />
          <path
            d="M 0 68 Q 35 60 65 54 T 130 34 T 190 22 T 235 8"
            fill="none"
            stroke="rgb(var(--accent))"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="235" cy="8" r="4" fill="rgb(var(--accent))" />
        </svg>
      </div>

      <p className="font-mono text-[9px] text-muted">
        SSR Architecture · Production
      </p>
    </div>
  );
}

export function ProjectVisual({ id }: { id: ProjectVisualId }) {
  switch (id) {
    case 'timetable':
      return <TimetablePreview />;
    case 'results':
      return <ResultsPreview />;
    case 'paperwhite':
      return <PaperwhitePreview />;
    case 'hackathon':
      return <HackathonPreview />;
    case 'fitness':
      return <FitnessPreview />;
    case 'naiyapudai':
      return <NaiyapudaiPreview />;
  }
}
