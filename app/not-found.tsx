import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center text-paper">
      <p className="eyebrow">404 / Route Not Found</p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
        Page slipped off the schedule.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        That path doesn’t exist. Head back to the portfolio to explore live
        projects, the OS lab, and the mechanical keyboard.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-paper px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
      >
        <ArrowLeft size={14} aria-hidden />
        Back home
      </Link>
    </main>
  );
}
