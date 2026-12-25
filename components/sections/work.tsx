'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from '@/lib/data';
import { ProjectVisual } from '@/components/project-visuals';
import { CaseStudyDrawer } from '@/components/case-study-drawer';
import { Reveal } from '@/components/reveal';

export function Work() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    category === 'all'
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <section id="work" className="border-b border-line">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">01 / Selected Work</p>
              <h2 className="mt-3 font-display text-display-md text-paper">
                Systems built for real users
              </h2>
              <p className="mt-3 max-w-xl text-base leading-[1.7] text-muted">
                Constraint solvers, exam-cell pipelines, privacy-first browser
                tools, and production client sites — each shipped to solve a
                concrete problem.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {projectCategories.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-all duration-200 ${
                      active
                        ? 'bg-paper text-canvas shadow-sm'
                        : 'border border-line bg-surface text-muted hover:border-paper/30 hover:text-paper'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bento Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visible.map((p, idx) => {
            const isHeroCard = category === 'all' && p.featured;
            return (
              <Reveal
                key={p.id}
                delay={idx * 60}
                className={
                  isHeroCard
                    ? 'md:col-span-2 lg:col-span-3'
                    : category === 'all'
                    ? 'md:col-span-1 lg:col-span-3 xl:col-span-3'
                    : 'md:col-span-1 lg:col-span-3'
                }
              >
                <article
                  onClick={() => setSelected(p)}
                  className="editorial-card group flex h-full cursor-pointer flex-col justify-between p-5 sm:p-6"
                >
                  <div>
                    {/* Visual showcase */}
                    <div className={isHeroCard ? 'h-56 sm:h-60' : 'h-44'}>
                      <ProjectVisual id={p.visual} />
                    </div>

                    {/* Header row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] tabular-nums text-muted">
                          {p.index}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          {p.categoryLabel}
                        </span>
                      </div>
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                        {p.outcome}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-paper transition-colors group-hover:text-accent sm:text-2xl">
                      {p.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-muted">
                      {p.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface-2/60 px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(p);
                      }}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper transition-colors group-hover:text-accent"
                    >
                      Case Study
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </button>

                    <div className="flex items-center gap-4">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent"
                        >
                          Live <ArrowUpRight size={12} aria-hidden />
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-paper"
                        >
                          Source <ArrowUpRight size={12} aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CaseStudyDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
