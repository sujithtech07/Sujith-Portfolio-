import { motion } from 'framer-motion';
import {
  Code2,
  Globe,
  BrainCircuit,
  Smartphone,
  Wrench,
  Layers,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SoundEffectType } from '../hooks/useSound';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  web: Globe,
  'ai-ds': BrainCircuit,
  mobile: Smartphone,
  tools: Wrench,
  core: Layers,
};

interface SkillsProps {
  playSound: (type: SoundEffectType) => void;
}

export function Skills({ playSound }: SkillsProps) {
  return (
    <section id="skills" className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Ambient background lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(100,30,50,0.11)_0%,transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(141,64,87,0.18)_0%,transparent_68%)] sm:h-[480px] sm:w-[480px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            02 / Skills
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            My Technical Toolkit
          </h2>
        </motion.div>

        {/* Six exhibition stations — hover only */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => playSound('navSoft')}
                className="group min-w-0 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[var(--accent-primary)] hover:shadow-[0_20px_48px_-12px_rgba(100,30,50,0.32)] dark:hover:shadow-[0_20px_48px_-12px_rgba(141,64,87,0.42)] sm:p-6"
              >
                {/* Icon + station number */}
                <div className="mb-4 flex items-center justify-between gap-2 sm:mb-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-colors duration-300 group-hover:bg-[var(--accent-primary)] group-hover:text-[#F5EFE6] sm:h-11 sm:w-11">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech shrink-0 text-xs text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--border-accent)] group-hover:text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Accent bottom bar that grows on hover */}
                <div className="mt-5 h-0.5 w-0 rounded-full bg-[var(--accent-primary)] transition-all duration-500 ease-out group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
