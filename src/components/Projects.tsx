import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCarousel } from './ProjectCarousel';
import type { SoundEffectType } from '../hooks/useSound';

interface ProjectsProps {
  playSound: (type: SoundEffectType) => void;
}

export function Projects({ playSound }: ProjectsProps) {
  return (
    <section id="projects" className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center sm:mb-12"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            03 / Projects
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Selected Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[var(--text-secondary)]">
            Turning ideas into intelligent and meaningful applications.
          </p>
        </motion.div>

        <ProjectCarousel projects={PROJECTS} playSound={playSound} />
      </div>
    </section>
  );
}

