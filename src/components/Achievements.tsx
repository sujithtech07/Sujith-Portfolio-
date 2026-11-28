import { motion } from 'framer-motion';
import {
  Trophy,
  Code2,
  Laptop,
  MessageSquare,
  BrainCircuit,
  GraduationCap,
  Briefcase,
  Star,
  Sparkles,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

/* Photos attached to specific milestones */
const MILESTONE_PHOTOS: Record<string, string> = {
  kpriet: '/journey-kpriet.jpg',
  orchestrate: '/journey-orchestrate.jpg',
  etronix: '/journey-etronix.jpg',
  promptwars: '/journey-promptwars.jpg',
};

/* Individual icon per milestone id */
const MILESTONE_ICONS: Record<string, typeof Trophy> = {
  kpriet:             Trophy,
  orchestrate:        Code2,
  etronix:            Laptop,
  promptwars:         MessageSquare,
  'goa-ai':           BrainCircuit,
  'google-bootcamps': GraduationCap,
  'google-developer': Code2,
  freelancing:        Briefcase,
  'dream-job':        Star,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            04 / Recognition &amp; Milestones
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            My Journey
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[var(--text-secondary)]">
            Key achievements, hackathons, and developer communities along the way.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Central glowing vertical line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute bottom-0 left-4 top-0 w-0.5 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--border-subtle)] shadow-[0_0_14px_rgba(141,64,87,0.55)] sm:left-5 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-10">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = MILESTONE_ICONS[item.id] ?? Sparkles;
              const isLeft = idx % 2 === 0;
              const isHighlight = item.category === 'highlight';
              const photo = MILESTONE_PHOTOS[item.id];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24, x: isLeft ? -16 : 16 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline node */}
                  <div
                    className={`absolute left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 shadow-md sm:left-5 sm:h-10 sm:w-10 md:left-1/2 ${
                      isHighlight
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[#F5EFE6] shadow-[0_0_18px_rgba(100,30,50,0.45)]'
                        : 'border-[var(--border-accent)] bg-[var(--bg-card)] text-[var(--accent-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  {/* Milestone card */}
                  <div
                    className={`ml-11 min-w-0 flex-1 sm:ml-14 md:ml-0 md:flex-none md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div
                      className={`rounded-3xl border p-4 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-accent)] sm:p-6 ${
                        isHighlight
                          ? 'border-[var(--border-accent)] bg-[var(--bg-card)]/95'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/88'
                      }`}
                    >
                      {/* Icon + badge row */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          isHighlight
                            ? 'bg-[var(--accent-primary)] text-[#F5EFE6]'
                            : 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className={`font-mono-tech rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isHighlight
                              ? 'bg-[var(--accent-primary)] text-[#F5EFE6]'
                              : 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>

                      {/* Optional photo */}
                      {photo && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.97 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)]"
                        >
                          <img
                            src={photo}
                            alt={`${item.title} moment`}
                            className="h-44 w-full object-cover object-center sm:h-52"
                          />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
