import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Send, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { SoundEffectType } from '../hooks/useSound';

interface ContactProps {
  playSound: (type: SoundEffectType) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact({ playSound }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playSound('contact');
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage(null);
      return;
    }

    setStatusMessage(
      'Form validated. Direct form submission requires a configured backend or email service; please use the "Email Me" button or mailto link to send your message directly.'
    );
  };

  return (
    <section id="contact" className="relative overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-14"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            05 / Contact
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
            Have an interesting idea or a project in mind? I&apos;m always open to connecting,
            collaborating, and exploring innovative technologies.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Reach out directly via email, phone, or LinkedIn.
                </p>
              </div>

              <div className="space-y-3.5 text-sm sm:space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={() => playSound('click')}
                  className="flex min-h-[44px] items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </p>
                    <p className="break-all font-medium text-[var(--text-primary)] sm:break-normal">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  onClick={() => playSound('click')}
                  className="flex min-h-[44px] items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">{PERSONAL_INFO.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => playSound('click')}
                className="inline-flex min-h-[44px] min-w-[130px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[var(--accent-secondary)]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('click')}
                className="inline-flex min-h-[44px] min-w-[130px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                aria-invalid={Boolean(errors.subject)}
                placeholder="Project collaboration, internship, or inquiry"
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
              />
              {errors.subject && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
                placeholder="Tell me about your idea or project..."
                className="w-full resize-none rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
              />
              {errors.message && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {statusMessage && (
              <div
                role="status"
                className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] p-4 text-xs leading-relaxed text-[var(--text-primary)]"
              >
                {statusMessage}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[var(--accent-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

