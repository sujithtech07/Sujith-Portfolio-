import { PERSONAL_INFO } from '../data/portfolioData';
import { NAV_SECTIONS } from './Navbar';
import type { SoundEffectType } from '../hooks/useSound';

interface FooterProps {
  playSound: (type: SoundEffectType) => void;
}

export function Footer({ playSound }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/60 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-serif-editorial text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            {PERSONAL_INFO.shortName}
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Building Intelligent Experiences Through Code.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6">
          {NAV_SECTIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => playSound('nav')}
              className="py-1 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-1.5 text-xs text-[var(--text-muted)] md:items-end">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              onClick={() => playSound('click')}
              className="break-all transition-colors hover:text-[var(--accent-primary)] sm:break-normal"
            >
              {PERSONAL_INFO.email}
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound('click')}
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              LinkedIn
            </a>
          </div>
          <p className="font-mono-tech">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

