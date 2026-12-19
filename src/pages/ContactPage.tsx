import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, ArrowUpRight, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from '../components/ui/BrandIcons';
import { PROFILE } from '../data/profile';
import { useDocumentSeo } from '../lib/seo';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(150),
  subject: z.string().trim().min(3, 'Please include a short subject.').max(160),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(4000),
  website: z.string().max(0).optional(), // Honeypot field
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  useDocumentSeo({
    title: 'Contact | Wassim Nasr — PFE Internship Inquiries',
    description:
      'Get in touch with Wassim Nasr for final-year cybersecurity engineering internship (PFE) opportunities starting January 2027.',
    path: '/contact',
  });

  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState('idle');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitState('error');
        setServerMessage(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to send your message right now. Please email wassimna0@gmail.com directly.'
        );
        return;
      }

      setSubmitState('success');
      setServerMessage(
        typeof data?.message === 'string'
          ? data.message
          : 'Your message has been validated and recorded. Thank you for reaching out.'
      );
      reset();
    } catch {
      setSubmitState('error');
      setServerMessage(
        'Network error submitting the form. You can reach me directly at wassimna0@gmail.com.'
      );
    }
  };

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="tech-label mb-3">Contact</p>
            <h1 className="font-display font-extrabold tracking-[-0.03em] text-[36px] md:text-[52px] leading-[1.06] text-[var(--text-primary)]">
              Get in touch.
            </h1>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed">
              Available for final-year engineering internship (PFE) interviews starting {PROFILE.startDateExact} ({PROFILE.durationPreference}) in cybersecurity, security operations, network security, and security automation.
            </p>

            <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <a
                href={PROFILE.phoneHref}
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">Phone</div>
                    <div className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors tabular-nums">
                      {PROFILE.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">Email</div>
                    <div className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">LinkedIn</div>
                    <div className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                      {PROFILE.linkedinLabel}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">GitHub</div>
                    <div className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                      {PROFILE.githubLabel}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="surface-panel p-6 md:p-9 space-y-6"
            >
              {/* Hidden honeypot field against automated spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-[var(--text-secondary)] mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    {...register('name')}
                    className="w-full px-4 py-3 rounded-sm bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-active)] focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[var(--danger)]">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-[var(--text-secondary)] mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                    className="w-full px-4 py-3 rounded-sm bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-active)] focus:outline-none transition-colors"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[var(--danger)]">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-[var(--text-secondary)] mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  aria-invalid={Boolean(errors.subject)}
                  {...register('subject')}
                  className="w-full px-4 py-3 rounded-sm bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-active)] focus:outline-none transition-colors"
                  placeholder="PFE Internship Opportunity — SOC / Cybersecurity"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[var(--danger)]">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-[var(--text-secondary)] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  aria-invalid={Boolean(errors.message)}
                  {...register('message')}
                  className="w-full px-4 py-3 rounded-sm bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-active)] focus:outline-none transition-colors resize-y"
                  placeholder="Share details about the role, team, start date, or technical focus..."
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[var(--danger)]">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              {submitState === 'success' && (
                <div
                  role="status"
                  className="p-4 rounded-sm bg-[var(--bg-secondary)] border border-[var(--success)]/40 flex items-start gap-3 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--success)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{serverMessage}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-sm bg-[var(--bg-secondary)] border border-[var(--danger)]/40 flex items-start gap-3 text-sm text-[var(--text-primary)]"
                >
                  <AlertCircle className="w-4 h-4 text-[var(--danger)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{serverMessage}</span>
                </div>
              )}

              <p className="text-xs text-[var(--text-muted)]">
                Protected by client- and server-side validation, honeypot spam filtering, and request rate limiting.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
