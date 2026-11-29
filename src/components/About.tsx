import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Languages, Sparkles, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="relative overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            01 / About
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] sm:p-9 lg:col-span-7"
          >
            {!photoError && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 flex items-center gap-4 border-b border-[var(--border-subtle)] pb-6"
              >
                <img
                  src="/profile.jpg"
                  alt="Sujith S.S."
                  onError={() => setPhotoError(true)}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-[var(--border-accent)] object-cover object-top shadow-sm sm:h-16 sm:w-16"
                />
                <div className="min-w-0">
                  <p className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </motion.div>
            )}

            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:space-y-5 sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-[var(--border-subtle)] pt-6 sm:mt-8">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                <Languages className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Languages Spoken</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAL_INFO.languages.map((lang) => (
                  <span
                    key={lang}
                    className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Structured Info Cards */}
          <div className="grid min-w-0 content-start items-start self-start gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-auto self-start rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] sm:p-6"
            >
              <div className="mb-3 flex items-center gap-2.5 text-[var(--accent-primary)]">
                <GraduationCap className="h-5 w-5 shrink-0" />
                <span className="font-mono-tech text-xs uppercase tracking-wider">Education</span>
              </div>
              <h3 className="font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                {PERSONAL_INFO.education.degree}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                {PERSONAL_INFO.education.institution}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono-tech rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-primary)]">
                  {PERSONAL_INFO.education.duration}
                </span>
                <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs text-[var(--text-muted)]">
                  {PERSONAL_INFO.education.currentYear}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="h-auto self-start rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] sm:p-6"
            >
              <div className="mb-3 flex items-center gap-2.5 text-[var(--accent-primary)]">
                <Sparkles className="h-5 w-5 shrink-0" />
                <span className="font-mono-tech text-xs uppercase tracking-wider">
                  AREAS OF INTEREST
                </span>
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>Software Engineering &amp; System Design</span>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>Full-Stack Web Development</span>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>Mobile Application Development</span>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>Artificial Intelligence &amp; Machine Learning</span>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>Data Science &amp; Intelligent Applications</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

