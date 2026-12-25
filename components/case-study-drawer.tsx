'use client';

import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { Project } from '@/lib/data';
import { ProjectVisual } from '@/components/project-visuals';

type CaseStudyDrawerProps = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-paper/35 backdrop-blur-sm dark:bg-black/65"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <aside className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-canvas p-6 shadow-lift sm:p-10">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">
              <span>
                Case Study {project.index} · {project.categoryLabel}
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-paper transition-colors hover:border-accent hover:text-accent"
            aria-label="Close case study"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {/* Visual preview */}
        <div className="mt-6 h-52 sm:h-56">
          <ProjectVisual id={project.visual} />
        </div>

        {/* Metadata strip */}
        <dl className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-line bg-surface p-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Outcome
            </dt>
            <dd className="mt-1 font-display text-sm font-semibold text-accent">
              {project.outcome}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Role
            </dt>
            <dd className="mt-1 font-display text-sm font-medium text-paper">
              {project.caseStudy.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Year
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-paper">
              {project.caseStudy.year}
            </dd>
          </div>
        </dl>

        {/* Narrative sections */}
        <div className="mt-8 space-y-7">
          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              01 / The Problem
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.75] text-paper/90">
              {project.caseStudy.problem}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              02 / What I Built
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.75] text-paper/90">
              {project.caseStudy.built}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              03 / Key Engineering Decisions
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.caseStudy.architecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-paper/85"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-accent/25 bg-accent/5 p-5">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              04 / Outcome
            </h3>
            <p className="mt-2 text-[15px] leading-[1.7] text-paper">
              {project.caseStudy.result}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-paper/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
            >
              Open Live App
              <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-paper/35"
            >
              View Source
              <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
