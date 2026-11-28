import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { SoundToggle } from './SoundToggle';
import type { ThemeMode } from '../hooks/useTheme';
import type { SoundEffectType } from '../hooks/useSound';

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  playSound: (type: SoundEffectType) => void;
}

export function Navbar({
  activeSection,
  onSelectSection,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  playSound,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    playSound('navSoft');
    onSelectSection(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`relative z-50 flex w-full max-w-6xl items-center justify-between gap-2 rounded-full border px-3 py-1.5 backdrop-blur-xl transition-all duration-300 sm:px-4 sm:py-2 ${
          scrolled
            ? 'border-[var(--border-accent)] bg-[var(--bg-glass)] shadow-[var(--shadow-card)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-glass)]/85'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif-editorial flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-2 py-1 text-base font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:px-2.5"
        >
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]" />
          <span>Sujith S.S.</span>
        </a>

        {/* Desktop Rubber-Band Segmented Navigation */}
        <div
          role="tablist"
          aria-label="Section navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-1 lg:flex"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                  isActive
                    ? 'text-[#F5EFE6]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="rubber-band-nav-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 26,
                      mass: 0.85,
                    }}
                    className="absolute inset-0 -z-0 rounded-full bg-[var(--accent-primary)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <SoundToggle
            soundEnabled={soundEnabled}
            onToggle={onToggleSound}
          />
          <ThemeToggle
            theme={theme}
            onToggle={() => {
              playSound('theme');
              onToggleTheme();
            }}
          />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              playSound('navSoft');
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Compact Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px] lg:hidden"
            />
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[4.5rem] z-40 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)]/95 p-4 shadow-[var(--shadow-card)] backdrop-blur-xl sm:inset-x-4 sm:top-20 lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_SECTIONS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-primary)] text-[#F5EFE6]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--accent-soft)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider opacity-80">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

