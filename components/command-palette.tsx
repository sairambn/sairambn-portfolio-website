'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FolderGit2,
  Keyboard,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { profile, projects } from '@/lib/data';
import { useTheme } from '@/components/theme-provider';

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(() => {
    const go = (hash: string) => {
      onClose();
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const openUrl = (url: string) => {
      onClose();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const base: PaletteItem[] = [
      {
        id: 'sec-intro',
        group: 'Navigate',
        label: 'Top / Introduction',
        hint: 'Hero',
        icon: <User size={15} strokeWidth={1.6} />,
        action: () => go('#intro'),
      },
      {
        id: 'sec-work',
        group: 'Navigate',
        label: 'Selected Work & Case Studies',
        hint: '6 projects',
        icon: <FolderGit2 size={15} strokeWidth={1.6} />,
        action: () => go('#work'),
      },
      {
        id: 'sec-lab',
        group: 'Navigate',
        label: 'Interactive Engineering Lab',
        hint: 'OS + Solver',
        icon: <Cpu size={15} strokeWidth={1.6} />,
        action: () => go('#lab'),
      },
      {
        id: 'sec-keyboard',
        group: 'Navigate',
        label: 'Mechanical Keyboard',
        hint: 'Audio thock',
        icon: <Keyboard size={15} strokeWidth={1.6} />,
        action: () => go('#keyboard'),
      },
      {
        id: 'sec-experience',
        group: 'Navigate',
        label: 'Experience & Education',
        hint: 'CEG · JEC',
        icon: <Sparkles size={15} strokeWidth={1.6} />,
        action: () => go('#experience'),
      },
      {
        id: 'sec-contact',
        group: 'Navigate',
        label: 'Contact & Socials',
        hint: 'Email',
        icon: <Mail size={15} strokeWidth={1.6} />,
        action: () => go('#contact'),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Email copied!' : `Copy ${profile.email}`,
        hint: 'Clipboard',
        icon: copied ? (
          <Check size={15} strokeWidth={1.8} className="text-accent" />
        ) : (
          <Copy size={15} strokeWidth={1.6} />
        ),
        action: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label:
          theme === 'dark' ? 'Switch to Light Atelier' : 'Switch to Obsidian Dark',
        hint: 'Theme',
        icon:
          theme === 'dark' ? (
            <Sun size={15} strokeWidth={1.6} />
          ) : (
            <Moon size={15} strokeWidth={1.6} />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Live Projects',
      label: p.title,
      hint: p.outcome,
      icon: <ExternalLink size={15} strokeWidth={1.6} />,
      action: () => openUrl(p.live ?? p.github ?? profile.github),
    }));

    const socialItems: PaletteItem[] = [
      {
        id: 'ext-github',
        group: 'Profiles',
        label: 'GitHub',
        hint: '@sairambn',
        icon: <ArrowUpRight size={15} strokeWidth={1.6} />,
        action: () => openUrl(profile.github),
      },
      {
        id: 'ext-linkedin',
        group: 'Profiles',
        label: 'LinkedIn',
        hint: 'in/sairambn',
        icon: <ArrowUpRight size={15} strokeWidth={1.6} />,
        action: () => openUrl(profile.linkedin),
      },
      {
        id: 'ext-leetcode',
        group: 'Profiles',
        label: 'LeetCode',
        hint: 'u/sairambn',
        icon: <ArrowUpRight size={15} strokeWidth={1.6} />,
        action: () => openUrl(profile.leetcode),
      },
    ];

    return [...base, ...projectItems, ...socialItems];
  }, [theme, toggleTheme, onClose, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length > 0 ? (i + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = filtered[activeIndex];
        if (target) target.action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const groups = Array.from(new Set(filtered.map((item) => item.group)));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-paper/30 px-4 pt-[14vh] backdrop-blur-sm dark:bg-black/65"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search size={16} className="shrink-0 text-muted" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or action..."
            className="w-full bg-transparent text-sm text-paper placeholder:text-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-muted hover:text-paper"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs text-muted">
              No matches for “{query}”.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {group}
                </p>
                {filtered
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const idx = filtered.indexOf(item);
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-accent/10 text-paper'
                            : 'text-paper/80 hover:bg-surface-2'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={isActive ? 'text-accent' : 'text-muted'}
                          >
                            {item.icon}
                          </span>
                          <span className="font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-[10px] text-muted">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface-2/60 px-4 py-2 font-mono text-[10px] text-muted">
          <span>↑↓ navigate · ↵ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
