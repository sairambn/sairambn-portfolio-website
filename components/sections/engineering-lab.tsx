'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Grid3x3,
  Pause,
  Play,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';

/* -------------------------------------------------------------------------- */
/* 1. CPU Scheduling Simulator (OS Teaching Demo)                             */
/* -------------------------------------------------------------------------- */

type Algo = 'fcfs' | 'sjf' | 'rr';

type Process = {
  id: string;
  arrival: number;
  burst: number;
  color: string;
};

type Segment = {
  id: string;
  start: number;
  end: number;
  color: string;
};

const PROCESS_COLORS = [
  '#b63d2d', // CEG terracotta
  '#1d4ed8', // precision cobalt
  '#0f766e', // deep teal
  '#b45309', // amber ochre
];

const INITIAL_PROCESSES: Process[] = [
  { id: 'P1', arrival: 0, burst: 5, color: PROCESS_COLORS[0] },
  { id: 'P2', arrival: 1, burst: 3, color: PROCESS_COLORS[1] },
  { id: 'P3', arrival: 2, burst: 4, color: PROCESS_COLORS[2] },
  { id: 'P4', arrival: 3, burst: 2, color: PROCESS_COLORS[3] },
];

function computeSchedule(processes: Process[], algo: Algo, quantum: number) {
  const n = processes.length;
  const remaining = new Map<string, number>();
  const completion = new Map<string, number>();
  processes.forEach((p) => remaining.set(p.id, p.burst));

  const segments: Segment[] = [];
  let time = 0;

  if (algo === 'fcfs') {
    const sorted = [...processes].sort(
      (a, b) => a.arrival - b.arrival || a.id.localeCompare(b.id)
    );
    for (const p of sorted) {
      if (time < p.arrival) {
        segments.push({ id: 'IDLE', start: time, end: p.arrival, color: '' });
        time = p.arrival;
      }
      const start = time;
      time += p.burst;
      segments.push({ id: p.id, start, end: time, color: p.color });
      completion.set(p.id, time);
    }
  } else if (algo === 'sjf') {
    const done = new Set<string>();
    while (done.size < n) {
      const ready = processes
        .filter((p) => !done.has(p.id) && p.arrival <= time)
        .sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
      if (ready.length === 0) {
        const nextArrival = Math.min(
          ...processes.filter((p) => !done.has(p.id)).map((p) => p.arrival)
        );
        segments.push({ id: 'IDLE', start: time, end: nextArrival, color: '' });
        time = nextArrival;
        continue;
      }
      const p = ready[0];
      const start = time;
      time += p.burst;
      segments.push({ id: p.id, start, end: time, color: p.color });
      completion.set(p.id, time);
      done.add(p.id);
    }
  } else {
    // Round Robin (FIFO ready queue)
    const sorted = [...processes].sort(
      (a, b) => a.arrival - b.arrival || a.id.localeCompare(b.id)
    );
    const queue: Process[] = [];
    const enqueued = new Set<string>();
    const enqueueArrivals = (upTo: number) => {
      for (const p of sorted) {
        if (!enqueued.has(p.id) && p.arrival <= upTo && (remaining.get(p.id) ?? 0) > 0) {
          queue.push(p);
          enqueued.add(p.id);
        }
      }
    };

    enqueueArrivals(time);
    while (completion.size < n) {
      if (queue.length === 0) {
        const next = sorted.find((p) => !enqueued.has(p.id));
        if (!next) break;
        segments.push({ id: 'IDLE', start: time, end: next.arrival, color: '' });
        time = next.arrival;
        enqueueArrivals(time);
        continue;
      }
      const current = queue.shift()!;
      const left = remaining.get(current.id) ?? 0;
      const slice = Math.min(quantum, left);
      const start = time;
      time += slice;
      remaining.set(current.id, left - slice);

      // Merge adjacent segment for same process
      const prev = segments[segments.length - 1];
      if (prev && prev.id === current.id) {
        prev.end = time;
      } else {
        segments.push({ id: current.id, start, end: time, color: current.color });
      }

      enqueueArrivals(time);
      if ((remaining.get(current.id) ?? 0) > 0) {
        queue.push(current);
      } else {
        completion.set(current.id, time);
      }
    }
  }

  const rows = processes.map((p) => {
    const ct = completion.get(p.id) ?? 0;
    const tat = ct - p.arrival;
    const wt = tat - p.burst;
    return { ...p, ct, tat, wt };
  });

  const avgWait = rows.reduce((s, r) => s + r.wt, 0) / rows.length;
  const avgTat = rows.reduce((s, r) => s + r.tat, 0) / rows.length;
  const totalTime = Math.max(1, time);

  return { segments, rows, avgWait, avgTat, totalTime };
}

function SchedulerLab() {
  const [algo, setAlgo] = useState<Algo>('rr');
  const [quantum, setQuantum] = useState(2);
  const [processes, setProcesses] = useState<Process[]>(INITIAL_PROCESSES);
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState<number | null>(null);

  const result = useMemo(
    () => computeSchedule(processes, algo, quantum),
    [processes, algo, quantum]
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setPlayhead((cur) => {
        const next = (cur ?? 0) + 1;
        if (next >= result.totalTime) {
          setPlaying(false);
          return result.totalTime;
        }
        return next;
      });
    }, 340);
    return () => window.clearInterval(id);
  }, [playing, result.totalTime]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (playhead === null || playhead >= result.totalTime) {
      setPlayhead(0);
    }
    setPlaying(true);
  };

  const resetPlayback = () => {
    setPlaying(false);
    setPlayhead(null);
  };

  const randomize = () => {
    resetPlayback();
    const next = PROCESS_COLORS.map((color, i) => ({
      id: `P${i + 1}`,
      arrival: i === 0 ? 0 : Math.floor(Math.random() * 5),
      burst: 1 + Math.floor(Math.random() * 6),
      color,
    }));
    setProcesses(next);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'fcfs', label: 'FCFS' },
              { id: 'sjf', label: 'SJF (Non-Preemptive)' },
              { id: 'rr', label: 'Round Robin' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                resetPlayback();
                setAlgo(item.id);
              }}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                algo === item.id
                  ? 'bg-paper text-canvas'
                  : 'border border-line bg-surface-2 text-muted hover:text-paper'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {algo === 'rr' && (
            <label className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
              <span>Quantum</span>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={quantum}
                onChange={(e) => {
                  resetPlayback();
                  setQuantum(Number(e.target.value));
                }}
                className="w-20 accent-accent"
              />
              <span className="w-4 font-semibold text-accent">{quantum}</span>
            </label>
          )}
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-1.5 font-mono text-[11px] font-medium text-canvas transition-colors hover:bg-accent"
          >
            {playing ? (
              <>
                <Pause size={12} aria-hidden />
                Pause
              </>
            ) : (
              <>
                <Play size={12} aria-hidden />
                {playhead !== null && playhead < result.totalTime ? 'Resume' : 'Run'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] text-paper transition-colors hover:border-accent hover:text-accent"
          >
            <Shuffle size={12} aria-hidden />
            New workload
          </button>
        </div>
      </div>

      {/* Gantt Chart */}
      <div className="rounded-xl border border-line bg-surface-2/60 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span>
            CPU Execution Timeline (Gantt)
            {playhead !== null && (
              <span className="ml-2 text-accent">· t = {playhead} ms</span>
            )}
          </span>
          <span>Total: {result.totalTime} ms</span>
        </div>

        <div className="relative flex h-12 w-full overflow-hidden rounded-lg border border-line bg-surface">
          {result.segments.map((seg, i) => {
            const widthPct = ((seg.end - seg.start) / result.totalTime) * 100;
            const isIdle = seg.id === 'IDLE';
            const dimmed = playhead !== null && seg.start >= playhead;
            const activeNow =
              playhead !== null && playhead >= seg.start && playhead < seg.end;
            return (
              <div
                key={`${seg.id}-${seg.start}-${i}`}
                title={`${seg.id}: ${seg.start} → ${seg.end}`}
                className={`relative flex h-full items-center justify-center border-r border-canvas/40 font-mono text-[11px] font-semibold transition-all duration-300 last:border-r-0 ${
                  isIdle ? 'bg-surface-2 text-muted' : 'text-white'
                } ${dimmed ? 'opacity-25' : 'opacity-100'} ${
                  activeNow ? 'ring-2 ring-inset ring-white/80' : ''
                }`}
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: isIdle ? undefined : seg.color,
                  minWidth: '22px',
                }}
              >
                <span className="truncate px-1">{isIdle ? '·' : seg.id}</span>
              </div>
            );
          })}
          {playhead !== null && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-paper shadow-[0_0_8px_rgba(0,0,0,0.45)] transition-all duration-300 ease-linear"
              style={{ left: `${(playhead / result.totalTime) * 100}%` }}
            />
          )}
        </div>

        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted tabular-nums">
          <span>t=0</span>
          <span>t={Math.floor(result.totalTime / 2)}</span>
          <span>t={result.totalTime}</span>
        </div>
      </div>

      {/* Metrics + Process table */}
      <div className="grid gap-4 md:grid-cols-[1fr_240px]">
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-line bg-surface-2/60 text-[10px] uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-3.5 py-2.5">Process</th>
                <th className="px-3 py-2.5">Arrival</th>
                <th className="px-3 py-2.5">Burst</th>
                <th className="px-3 py-2.5">Wait</th>
                <th className="px-3.5 py-2.5">Turnaround</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {result.rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-3.5 py-2.5 font-semibold text-paper">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: r.color }}
                      />
                      {r.id}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 tabular-nums text-muted">
                    {r.arrival}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums text-muted">
                    {r.burst}
                  </td>
                  <td className="px-3 py-2.5 tabular-nums font-medium text-paper">
                    {r.wt}
                  </td>
                  <td className="px-3.5 py-2.5 tabular-nums font-medium text-paper">
                    {r.tat}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-center gap-3 rounded-xl border border-line bg-surface p-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Avg. Waiting Time
            </p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-accent">
              {result.avgWait.toFixed(2)}
              <span className="ml-1 font-mono text-xs font-normal text-muted">
                ms
              </span>
            </p>
          </div>
          <div className="border-t border-line pt-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Avg. Turnaround
            </p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-paper">
              {result.avgTat.toFixed(2)}
              <span className="ml-1 font-mono text-xs font-normal text-muted">
                ms
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Mini Timetable Constraint Solver (Inspired by Master Timetable Gen)     */
/* -------------------------------------------------------------------------- */

const TEACHERS = ['Prof. A', 'Prof. B', 'Prof. C'];
const CLASSES = ['Sec A', 'Sec B', 'Sec C'];
const PERIODS = ['Period 1', 'Period 2', 'Period 3'];

const TEACHER_STYLES: Record<string, string> = {
  'Prof. A': 'border-accent/40 bg-accent/10 text-accent',
  'Prof. B': 'border-accent-2/40 bg-accent-2/10 text-accent-2',
  'Prof. C': 'border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
};

function solveLatinGrid(): string[][] {
  const pool = [...TEACHERS].sort(() => Math.random() - 0.5);
  const grid: string[][] = Array.from({ length: 3 }, () => Array(3).fill(''));

  const canPlace = (r: number, c: number, teacher: string) => {
    for (let i = 0; i < 3; i++) {
      if (grid[r][i] === teacher || grid[i][c] === teacher) return false;
    }
    return true;
  };

  const backtrack = (pos: number): boolean => {
    if (pos === 9) return true;
    const r = Math.floor(pos / 3);
    const c = pos % 3;
    const choices = [...pool].sort(() => Math.random() - 0.5);
    for (const t of choices) {
      if (canPlace(r, c, t)) {
        grid[r][c] = t;
        if (backtrack(pos + 1)) return true;
        grid[r][c] = '';
      }
    }
    return false;
  };

  backtrack(0);
  return grid;
}

function TimetableLab() {
  // Start intentionally with ONE conflict so visitor immediately sees the detector work!
  const [grid, setGrid] = useState<string[][]>([
    ['Prof. A', 'Prof. B', 'Prof. C'],
    ['Prof. B', 'Prof. A', 'Prof. C'],
    ['Prof. C', 'Prof. A', 'Prof. B'],
  ]);

  const conflicts = useMemo(() => {
    const cellErrors = new Set<string>();
    const messages: string[] = [];

    for (let c = 0; c < 3; c++) {
      const seen = new Map<string, number[]>();
      for (let r = 0; r < 3; r++) {
        const t = grid[r][c];
        const list = seen.get(t) ?? [];
        list.push(r);
        seen.set(t, list);
      }
      seen.forEach((rows, teacher) => {
        if (rows.length > 1) {
          rows.forEach((r) => cellErrors.add(`${r}-${c}`));
          messages.push(
            `${PERIODS[c]}: ${teacher} double-booked (${rows
              .map((r) => CLASSES[r])
              .join(' & ')})`
          );
        }
      });
    }

    return { cellErrors, messages };
  }, [grid]);

  const cycleCell = (r: number, c: number) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      const idx = TEACHERS.indexOf(next[r][c]);
      next[r][c] = TEACHERS[(idx + 1) % TEACHERS.length];
      return next;
    });
  };

  const handleSolve = () => {
    setGrid(solveLatinGrid());
  };

  const hasConflict = conflicts.messages.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium ${
            hasConflict
              ? 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
          }`}
        >
          {hasConflict ? (
            <>
              <AlertTriangle size={13} aria-hidden />
              {conflicts.messages.length} conflict
              {conflicts.messages.length > 1 ? 's' : ''} detected
            </>
          ) : (
            <>
              <CheckCircle2 size={13} aria-hidden />0 conflicts — valid schedule
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleSolve}
          className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-canvas transition-colors hover:bg-accent"
        >
          <Sparkles size={13} aria-hidden />
          Auto-Solve
        </button>
      </div>

      {/* Interactive 3x3 schedule grid */}
      <div className="overflow-x-auto rounded-xl border border-line bg-surface-2/60 p-4 sm:p-5">
        <div className="min-w-[420px]">
          <div className="mb-2 grid grid-cols-[90px_repeat(3,1fr)] gap-2.5">
            <div />
            {PERIODS.map((p) => (
              <div
                key={p}
                className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
              >
                {p}
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            {CLASSES.map((cls, r) => (
              <div
                key={cls}
                className="grid grid-cols-[90px_repeat(3,1fr)] items-center gap-2.5"
              >
                <span className="font-mono text-xs font-medium text-paper">
                  {cls}
                </span>
                {PERIODS.map((_, c) => {
                  const teacher = grid[r][c];
                  const isError = conflicts.cellErrors.has(`${r}-${c}`);
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => cycleCell(r, c)}
                      className={`flex h-14 flex-col items-center justify-center rounded-xl border font-mono text-xs font-semibold transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] ${
                        isError
                          ? 'border-red-500 bg-red-500/15 text-red-700 ring-2 ring-red-500/25 dark:text-red-300'
                          : TEACHER_STYLES[teacher]
                      }`}
                    >
                      <span>{teacher}</span>
                      <span className="mt-0.5 text-[9px] font-normal opacity-75">
                        {isError ? 'CLASH' : 'tap to swap'}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live status feedback */}
      <div className="rounded-xl border border-line bg-surface p-4 font-mono text-xs">
        {hasConflict ? (
          <ul className="space-y-1 text-red-700 dark:text-red-400">
            {conflicts.messages.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        ) : (
          <p className="text-emerald-700 dark:text-emerald-400">
            Backtracking solver satisfied every teacher and period constraint.
            Click any cell to break it again — or hit Auto-Solve for a new valid layout.
          </p>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Section                                                               */
/* -------------------------------------------------------------------------- */

export function EngineeringLab() {
  const [tab, setTab] = useState<'os' | 'solver'>('os');

  return (
    <section id="lab" className="border-b border-line bg-surface-2/35">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">02 / Interactive Engineering Lab</p>
              <h2 className="mt-3 font-display text-display-md text-paper">
                Don’t just read the resume — run the algorithms
              </h2>
              <p className="mt-3 max-w-xl text-base leading-[1.7] text-muted">
                Two live mini-simulators straight from the classes I teach and
                the scheduling tools I ship.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-line bg-surface p-1">
              <button
                type="button"
                onClick={() => setTab('os')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-all ${
                  tab === 'os'
                    ? 'bg-paper text-canvas'
                    : 'text-muted hover:text-paper'
                }`}
              >
                <Cpu size={13} aria-hidden />
                CPU Scheduler
              </button>
              <button
                type="button"
                onClick={() => setTab('solver')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-all ${
                  tab === 'solver'
                    ? 'bg-paper text-canvas'
                    : 'text-muted hover:text-paper'
                }`}
              >
                <Grid3x3 size={13} aria-hidden />
                Constraint Solver
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 rounded-2xl border border-line bg-surface p-5 shadow-soft sm:p-8">
            {tab === 'os' ? <SchedulerLab /> : <TimetableLab />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
