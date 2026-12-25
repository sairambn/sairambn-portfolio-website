import { principles } from '@/lib/data';
import { Reveal } from '@/components/reveal';

export function Approach() {
  return (
    <section id="approach" className="border-b border-line bg-surface-2/35">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">05 / Engineering Ethos</p>
              <h2 className="mt-3 font-display text-display-md text-paper">
                How I build
              </h2>
            </div>
            <p className="max-w-md text-sm leading-[1.7] text-muted">
              Four boring habits that consistently ship dependable software.
            </p>
          </div>
        </Reveal>

        <ol className="grid gap-5 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.index} delay={i * 55}>
              <li className="editorial-card flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tabular-nums text-accent">
                    Nº {p.index}
                  </span>
                  <span className="h-[1px] w-12 bg-line" aria-hidden />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-muted">
                    {p.body}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
