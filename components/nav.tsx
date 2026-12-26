'use client';

import { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { CommandPalette } from '@/components/command-palette';
import { profile } from '@/lib/data';

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#lab', label: 'Lab' },
  { href: '#keyboard', label: 'Keyboard' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = '';
      if (y >= 220) {
        for (const link of navLinks) {
          const el = document.querySelector(link.href);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom > 100) {
              current = link.href;
            }
          }
        }
        // Fallback when scrolled near very bottom of page
        if (max > 0 && y >= max - 80) {
          current = '#contact';
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-line/90 bg-canvas/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-canvas/40 backdrop-blur-sm'
        }`}
      >
        {/* Scroll progress hairline */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-accent transition-[width] duration-75 ease-out"
          style={{ width: `${(progress * 100).toFixed(2)}%` }}
        />

        <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5 md:px-8">
          <a
            href="#intro"
            className="group flex items-center gap-3 text-paper"
            onClick={() => setOpen(false)}
          >
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-line bg-surface-2 ring-1 ring-transparent transition-all duration-300 group-hover:ring-accent/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/content.jpg"
                alt={profile.name}
                width={64}
                height={64}
                className="h-full w-full object-cover"
                style={{ objectPosition: '25% 42%' }}
              />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-[15px] font-semibold leading-none tracking-tight">
                {profile.shortName}
              </span>
              {istTime && (
                <span className="mt-0.5 hidden font-mono text-[10px] tracking-[0.06em] text-muted sm:inline">
                  Chennai · {istTime} IST
                </span>
              )}
            </div>
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((l) => {
              const active = activeSection === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`link-meta relative ${
                    active ? '!text-accent' : ''
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface/80 px-3 font-mono text-[11px] text-muted transition-colors hover:border-paper/30 hover:text-paper"
              aria-label="Open command palette"
            >
              <Search size={13} strokeWidth={1.75} aria-hidden />
              <span className="hidden sm:inline">Jump</span>
              <kbd className="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[9px] font-medium leading-none text-muted sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-paper transition-colors hover:border-paper/30 hover:text-accent"
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? (
                <Sun size={15} strokeWidth={1.75} aria-hidden />
              ) : (
                <Moon size={15} strokeWidth={1.75} aria-hidden />
              )}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center rounded-full bg-paper px-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-canvas transition-colors hover:bg-accent sm:inline-flex"
            >
              GitHub
            </a>

            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-paper lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X size={18} strokeWidth={1.75} />
              ) : (
                <Menu size={18} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden">
            <nav
              className="mx-auto flex max-w-site flex-col px-5 py-4"
              aria-label="Mobile"
            >
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/60 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors last:border-0 hover:text-paper"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-accent"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
