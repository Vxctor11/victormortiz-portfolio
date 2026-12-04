import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { sections } from '../../data/navigation';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { Theme } from '../../hooks/useTheme';
import { CloseIcon, MenuIcon } from '../ui/Icons';
import { ThemeToggle } from './ThemeToggle';

const sectionIds = sections.map((s) => s.id);

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);

  // On mobile, closing the menu while the browser scrolls interrupts the jump,
  // so we scroll to the section once the menu has finished closing.
  const onMobileLinkClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    pendingTarget.current = id;
    setOpen(false);
  };

  const scrollToPendingTarget = () => {
    const id = pendingTarget.current;
    pendingTarget.current = null;
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    history.pushState(null, '', `#${id}`);
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    // Move focus to the chosen section for screen reader and keyboard users.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  // Close the menu on Escape (returning focus to the button) and on switching to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      active === id
        ? 'bg-rose-50 text-rose-800 dark:bg-rose-400/10 dark:text-rose-300'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-slate-50/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="rounded-md font-mono text-base font-bold tracking-tight">
          <span className="text-rose-700 dark:text-rose-400">~/</span>
          {profile.name.split(' ')[0]?.toLowerCase()}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={linkClass(s.id)}
                  aria-current={active === s.id ? 'location' : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false} onExitComplete={scrollToPendingTarget}>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile menu"
            className="overflow-hidden border-t border-slate-200 md:hidden dark:border-slate-800"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="flex flex-col gap-1 px-5 py-3">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`block ${linkClass(s.id)} text-base`}
                    aria-current={active === s.id ? 'location' : undefined}
                    onClick={(event) => onMobileLinkClick(event, s.id)}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
