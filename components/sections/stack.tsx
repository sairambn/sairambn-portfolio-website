import { ArrowUpRight } from 'lucide-react';
import { practiceSignal, skillGroups } from '@/lib/data';
import { Reveal } from '@/components/reveal';

const barHeight = (level: number) => {
  if (level >= 3) return 'h-12 bg-accent';
  if (level === 2) return 'h-8 bg-accent/55';
  return 'h-4 bg-accent/25';
};

export function Stack() {
  return (
    <section id="stack" className="border-b border-line">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="eyebrow">06 / Skills &amp; Practice</p>
          <h2 className="mt-3 font-display text-display-md text-paper">
            Toolkit &amp; daily discipline
          </h2>
        </Reveal>

        {/* Skills 4-column taxonomy */}
        <Reveal delay={70}>
          <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 font-display text-[15.5px] font-medium text-paper"
                    >
                      <span
                        className="h-1 w-1 rounded-full bg-accent/70"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Honest Practice Signal Card */}
        <Reveal delay={120}>
          <div className="mt-16 grid gap-8 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    Practice &amp; Shipping Signal
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-[1.68] text-muted">
                    {practiceSignal.summary}
                  </p>
                </div>

                <div className="flex items-end gap-2" aria-label="Recent 4 week momentum">
                  {practiceSignal.weeks.map((w) => (
                    <div
                      key={w.label}
                      className="flex flex-col items-center gap-1.5"
                      title={`${w.label}: ${w.desc}`}
                    >
                      <div className={`w-3.5 rounded-t-sm ${barHeight(w.level)}`} />
                      <span className="font-mono text-[9px] text-muted">
                        {w.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {practiceSignal.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-2xl font-semibold tracking-tight text-paper">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-paper/80">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {practiceSignal.lanes.map((lane) => (
                <a
                  key={lane.title}
                  href={lane.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-line bg-surface-2/50 p-4 transition-all hover:border-accent/45 hover:bg-surface-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-paper transition-colors group-hover:text-accent">
                      {lane.title}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted group-hover:text-accent">
                      {lane.tag}
                      <ArrowUpRight size={12} aria-hidden />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-[1.6] text-muted">
                    {lane.body}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
