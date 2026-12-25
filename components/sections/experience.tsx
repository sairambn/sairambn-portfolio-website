import { GraduationCap, Briefcase } from 'lucide-react';
import { experience } from '@/lib/data';
import { Reveal } from '@/components/reveal';

export function Experience() {
  return (
    <section id="experience" className="border-b border-line">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
            <div>
              <p className="eyebrow">04 / Background</p>
              <h2 className="mt-3 font-display text-display-md text-paper">
                Experience &amp; education
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-muted">
                Bridging rigorous CS fundamentals taught in the classroom with
                software that survives real daily use.
              </p>
            </div>

            <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
              {experience.map((item, i) => (
                <li key={item.role} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-canvas bg-accent sm:-left-[41px]"
                  />
                  <div className="editorial-card p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                        {i === 0 ? (
                          <Briefcase size={13} aria-hidden />
                        ) : (
                          <GraduationCap size={13} aria-hidden />
                        )}
                        {item.tag}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-paper/80">
                      {item.place}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="text-[14.5px] leading-[1.68] text-muted"
                        >
                          — {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
