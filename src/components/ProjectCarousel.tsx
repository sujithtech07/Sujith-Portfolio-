import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, X, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { HolographicCard } from './HolographicCard';
import type { SoundEffectType } from '../hooks/useSound';

interface ProjectCarouselProps {
  projects: ProjectItem[];
  playSound: (type: SoundEffectType) => void;
}

export function ProjectCarousel({ projects, playSound }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [radius, setRadius] = useState(340);
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const count = projects.length;
  const angleStep = 360 / count;

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 400) {
        setRadius(185);
      } else if (window.innerWidth < 640) {
        setRadius(220);
      } else if (window.innerWidth < 1024) {
        setRadius(290);
      } else {
        setRadius(370);
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  const goPrev = useCallback(() => {
    playSound('carousel');
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count, playSound]);

  const goNext = useCallback(() => {
    playSound('carousel');
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count, playSound]);

  const goTo = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      playSound('carousel');
      setActiveIndex(index);
    },
    [activeIndex, playSound]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === 'Escape') setSelectedProject(null);
        return;
      }
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, selectedProject]);

  // Pointer/Touch drag handlers
  const handleDragStart = (clientX: number, clientY: number) => {
    dragStartX.current = clientX;
    dragStartY.current = clientY;
    didSwipeRef.current = false;
  };

  const handleDragEnd = (clientX: number, clientY: number) => {
    if (dragStartX.current === null || dragStartY.current === null) return;
    const diffX = clientX - dragStartX.current;
    const diffY = clientY - dragStartY.current;
    if (Math.abs(diffX) > 36 && Math.abs(diffX) > Math.abs(diffY)) {
      didSwipeRef.current = true;
      if (diffX > 0) goPrev();
      else goNext();
    }
    dragStartX.current = null;
    dragStartY.current = null;
  };

  const handleDragCancel = () => {
    dragStartX.current = null;
    dragStartY.current = null;
  };

  return (
    <div className="relative">
      {/* 3D Circular Orbit Stage */}
      <div
        className="perspective-1400 relative mx-auto flex h-[470px] w-full max-w-5xl select-none touch-pan-y overscroll-x-contain items-center justify-center overflow-visible sm:h-[500px]"
        onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
        onMouseUp={(e) => handleDragEnd(e.clientX, e.clientY)}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
        onTouchCancel={handleDragCancel}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects circular carousel"
      >
        <div
          className="preserve-3d relative h-[430px] w-[min(calc(100vw-2.5rem),316px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[400px] sm:w-[340px]"
          style={{
            transform: `translateZ(-${radius}px) rotateY(${-activeIndex * angleStep}deg)`,
          }}
        >
          {projects.map((project, idx) => {
            const itemAngle = idx * angleStep;
            const isActive = idx === activeIndex;

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (didSwipeRef.current) {
                    didSwipeRef.current = false;
                    return;
                  }
                  if (!isActive) goTo(idx);
                }}
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                }}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive ? 'z-20 opacity-100' : 'z-10 cursor-pointer opacity-55 hover:opacity-80'
                }`}
              >
                <HolographicCard isActive={isActive} className="h-full p-5 sm:p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      {/* Abstract Visual Header */}
                      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
                        <span className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--accent-primary)]">
                          PROJECT {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            project.isInDevelopment
                              ? 'bg-[var(--accent-primary)] text-[#F5EFE6]'
                              : 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          }`}
                        >
                          {project.roleOrStatus}
                        </span>
                      </div>

                      <h3 className="font-serif-editorial text-xl font-semibold leading-tight text-[var(--text-primary)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                        {project.subtitle}
                      </p>

                      <p className="mt-3 line-clamp-4 text-[13.5px] leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-sm">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-3 sm:space-y-4 sm:pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {isActive && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playSound('navSoft');
                            setSelectedProject(project);
                          }}
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-medium text-[#F5EFE6] transition-colors hover:bg-[var(--accent-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:min-h-0"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </HolographicCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls & Indicators */}
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[#F5EFE6] sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-0.5 sm:gap-1" role="tablist" aria-label="Project indicators">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${p.title}`}
                onClick={() => goTo(idx)}
                className="flex h-10 min-w-[24px] items-center justify-center px-1 sm:h-8"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-[var(--accent-primary)]'
                      : 'w-2 bg-[var(--border-accent)] hover:bg-[var(--accent-secondary)]'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[#F5EFE6] sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <p className="font-mono-tech text-center text-[11px] text-[var(--text-muted)]">
          Drag, swipe, or use arrow keys
        </p>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)] p-5 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => {
                  playSound('navSoft');
                  setSelectedProject(null);
                }}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:right-5 sm:top-5 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                  Project {String(projects.findIndex((p) => p.id === selectedProject.id) + 1).padStart(2, '0')} • {selectedProject.roleOrStatus}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-serif-editorial mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                  {selectedProject.subtitle}
                </p>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.description}
              </p>

              {selectedProject.contributions.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Key Contributions
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {selectedProject.contributions.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.recognitionCategories && (
                <div className="mt-6">
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Recognition Categories
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.recognitionCategories.map((cat) => (
                      <span
                        key={cat}
                        className="font-mono-tech rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

