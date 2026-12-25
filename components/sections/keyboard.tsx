'use client';

import dynamic from 'next/dynamic';
import { Reveal } from '@/components/reveal';

const VintageKeyboard = dynamic(
  () => import('@/components/ui/vintage-keyboard').then((m) => m.Component),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex min-h-[340px] w-full items-center justify-center rounded-2xl border border-line bg-[#141210]"
        aria-hidden
      >
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#cbb697]/70">
          Warming up switches…
        </span>
      </div>
    ),
  }
);

export function Keyboard() {
  return (
    <section id="keyboard" className="border-b border-line">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">03 / Craft &amp; Feel</p>
              <h2 className="mt-3 font-display text-display-md text-paper">
                Type something real
              </h2>
              <p className="mt-3 max-w-xl text-base leading-[1.7] text-muted">
                Walnut case, sculpted PBT keycaps, stereo Web Audio thock. Use
                your real keyboard or click the caps — try typing{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-accent">
                  sudo
                </code>{' '}
                or{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-accent">
                  hire
                </code>
                .
              </p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Web Audio Synth · Home-row bumps
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="overflow-x-auto pb-2 no-scrollbar">
            <div className="min-w-[660px] md:min-w-0">
              <VintageKeyboard />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
