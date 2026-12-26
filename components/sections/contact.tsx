'use client';

import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '@/lib/data';
import { Reveal } from '@/components/reveal';

const socials = [
  { label: 'LinkedIn', handle: 'in/sairambn', href: profile.linkedin },
  { label: 'GitHub', handle: '@sairambn', href: profile.github },
  { label: 'LeetCode', handle: 'u/sairambn', href: profile.leetcode },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-surface-2/40">
      {/* Giant subtle calligraphic watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 right-6 select-none pr-6 font-script text-[clamp(7.5rem,18vw,16rem)] leading-none text-paper/[0.03] md:right-12"
      >
        Sairam
      </span>

      <div className="relative z-10 mx-auto max-w-site px-5 pb-12 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <p className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for SDE Roles
          </p>

          <h2 className="mt-4 max-w-3xl font-display text-display-lg tracking-tight text-paper">
            Let’s build software that stays fast, clean, and useful.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-[1.7] text-muted">
            {profile.openTo}. Email is the fastest way to reach me — I reply
            promptly.
          </p>

          {/* Giant interactive email row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="link-quiet inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight sm:text-4xl"
            >
              <Mail size={28} className="text-accent" strokeWidth={1.6} aria-hidden />
              {profile.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 font-mono text-xs font-medium text-paper shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400" aria-hidden />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden />
                  Copy email
                </>
              )}
            </button>
          </div>

          {/* Social links grid */}
          <div className="mt-14 grid gap-4 border-t border-line pt-10 sm:grid-cols-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card group flex items-center justify-between p-5"
              >
                <div>
                  <p className="font-display text-lg font-semibold text-paper transition-colors group-hover:text-accent">
                    {s.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {s.handle}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Colophon */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 font-mono text-[11px] text-muted">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}
            <span className="mx-2 text-line">·</span>
            {profile.education}
            <span className="mx-2 text-line">·</span>
            Chennai
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[10px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:text-accent"
          >
            Back to top <ArrowUp size={12} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
