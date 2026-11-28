import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { SoundEffectType } from '../hooks/useSound';

interface HeroProps {
  playSound: (type: SoundEffectType) => void;
}

export function Hero({ playSound }: HeroProps) {
  const [photoError, setPhotoError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const [cardHovered, setCardHovered] = useState(false);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setCardTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 8,
    });
  };

  const handleCardMouseEnter = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setCardHovered(true);
  };

  const handleCardMouseLeave = () => {
    setCardHovered(false);
    setCardTilt({ rx: 0, ry: 0 });
  };

  const scrollTo = (id: string) => {
    playSound('navSoft');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen min-h-[100dvh] items-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8"
    >
      {/* Medium Floating Gradient Orbs — wine red, dusty rose, warm beige */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Orb 1 — wine red, top-right */}
        <motion.div
          animate={{ y: [0, -24, 0], x: [0, 14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[8%] top-[8%] h-52 w-52 rounded-full blur-2xl sm:h-72 sm:w-72 md:h-80 md:w-80"
          style={{
            background: 'radial-gradient(circle, rgba(120,30,55,0.68) 0%, rgba(120,30,55,0.28) 50%, transparent 72%)',
            opacity: 0.5,
          }}
        />
        {/* Orb 2 — dusty rose, bottom-left */}
        <motion.div
          animate={{ y: [0, 26, 0], x: [0, -14, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-[10%] left-[4%] h-48 w-48 rounded-full blur-2xl sm:h-64 sm:w-64 md:h-72 md:w-72"
          style={{
            background: 'radial-gradient(circle, rgba(185,90,115,0.62) 0%, rgba(185,90,115,0.24) 50%, transparent 72%)',
            opacity: 0.46,
          }}
        />
        {/* Orb 3 — warm beige, center */}
        <motion.div
          animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
          className="absolute left-[20%] top-[36%] h-44 w-44 rounded-full blur-2xl sm:h-56 sm:w-56 md:h-64 md:w-64"
          style={{
            background: 'radial-gradient(circle, rgba(210,180,145,0.62) 0%, rgba(210,180,145,0.22) 50%, transparent 72%)',
            opacity: 0.42,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Typography Column */}
        <div className="min-w-0 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-[var(--border-accent)] bg-[var(--bg-card)]/75 px-3.5 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-4"
          >
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--accent-primary)]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Aspiring Software Engineer
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-tech mb-4 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] sm:text-sm sm:tracking-[0.2em]"
          >
            AI &amp; Data Science Student | Full-Stack Developer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[2.125rem] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-6xl sm:leading-[1.08] lg:text-[4.25rem]"
          >
            Building Intelligent Experiences{' '}
            <span className="italic text-[var(--accent-primary)]">Through Code.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:mt-6 sm:text-lg"
          >
            Exploring the intersection of software engineering, AI, and innovation to build
            meaningful digital experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex min-h-[44px] flex-1 basis-[155px] items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-3 text-sm font-medium text-[#F5EFE6] shadow-sm transition-all hover:bg-[var(--accent-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:flex-initial sm:basis-auto sm:px-6"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex min-h-[44px] flex-1 basis-[145px] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:flex-initial sm:basis-auto"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Typography-Based Editorial Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md lg:col-span-4 lg:max-w-none"
        >
          <div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseEnter={handleCardMouseEnter}
            onMouseLeave={handleCardMouseLeave}
            style={{
              transform: cardHovered
                ? `perspective(1000px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg) translateY(-6px)`
                : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
              transition: cardHovered
                ? 'transform 0.14s ease-out, box-shadow 0.35s ease-out, border-color 0.35s ease-out'
                : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease-out, border-color 0.45s ease-out',
            }}
            className="group relative overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)]/80 p-5 shadow-[var(--shadow-card)] backdrop-blur-xl hover:border-[var(--accent-primary)] hover:shadow-[0_22px_55px_-14px_rgba(100,30,50,0.34)] dark:hover:shadow-[0_22px_55px_-14px_rgba(141,64,87,0.44)] sm:p-7"
          >
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(100,30,50,0.18)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(141,64,87,0.28)_0%,transparent_70%)]" />

            <div className="relative space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  00 / Identity
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-primary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  2nd Year B.Tech
                </span>
              </div>

              <div className="border-y border-[var(--border-subtle)] py-4 sm:py-5">
                {!photoError && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-4 overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-primary)]"
                  >
                    <img
                      src="/profile.jpg"
                      alt="Sujith S.S. — Aspiring Software Engineer and AI & Data Science Student"
                      onError={() => setPhotoError(true)}
                      className="h-60 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-64"
                    />
                  </motion.div>
                )}
                <p className="font-serif-editorial text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Sujith S.S.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PERSONAL_INFO.education.degree}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {PERSONAL_INFO.education.institution}
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="font-mono-tech flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1 text-[11px] text-[var(--text-muted)]">
                  <span>FOCUS</span>
                  <span className="text-[var(--text-primary)]">AI • Full-Stack • Mobile</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

