import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE, ENGINEERING_IDENTITY } from '../data/profile';
import { EDUCATION } from '../data/experience';
import { CERTIFICATIONS_NOTE } from '../data/certifications';
import { useDocumentSeo } from '../lib/seo';
import { CvDownloadMenu } from '../components/ui/CvDownloadMenu';

export function AboutPage() {
  useDocumentSeo({
    title: 'About | Wassim Nasr — Cybersecurity Engineering Student',
    description:
      'Background, engineering focus, education, and PFE internship availability for Wassim Nasr, final-year Cybersecurity Engineering student in Tunisia.',
    path: '/about',
  });

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-8">
            <p className="tech-label mb-3">About Wassim Nasr</p>
            <h1 className="font-display font-extrabold tracking-[-0.03em] text-[36px] md:text-[56px] leading-[1.06] text-[var(--text-primary)]">
              Understanding systems to defend them better.
            </h1>
            <p className="mt-6 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {PROFILE.heroExtended}
            </p>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              My path started in software development — building full-stack platforms, REST APIs, relational and document databases, and Flutter mobile clients. Moving into cybersecurity engineering allowed me to apply that builder mindset to log collection, Wazuh SIEM monitoring, FortiGate network architecture, and Python-based analyst automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/projects" className="btn-primary">
                <span>Explore Case Studies</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <CvDownloadMenu variant="secondary" label="Download CV" />
            </div>
          </div>

          <aside className="lg:col-span-4 surface-panel p-6 md:p-7 space-y-5">
            <div>
              <p className="text-xs font-mono text-[var(--text-muted)]">PFE Internship Target</p>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                Starting {PROFILE.startDateExact}
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {PROFILE.durationPreference}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-mono text-[var(--text-muted)]">Location &amp; Mode</p>
              <ul className="mt-1.5 space-y-1 text-sm text-[var(--text-secondary)]">
                {PROFILE.targetMarket.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-mono text-[var(--text-muted)]">Direct Contact</p>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                <a href={PROFILE.phoneHref} className="hover:text-[var(--accent-secondary)] transition-colors">
                  {PROFILE.phone}
                </a>
              </p>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent-secondary)] transition-colors">
                  {PROFILE.email}
                </a>
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-mono text-[var(--text-muted)]">Languages</p>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                {PROFILE.languages.map((lang) => (
                  <span key={lang.name}>
                    <span className="text-[var(--text-primary)]">{lang.name}</span> ({lang.level})
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Target Roles & Engineering Pillars */}
        <section className="py-16 border-b border-[var(--border-subtle)]">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-8">
            How I work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGINEERING_IDENTITY.map((pillar) => (
              <div key={pillar.number} className="surface-panel p-6">
                <span className="tech-label text-[var(--text-muted)]">{pillar.number}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-6">
              Education
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="py-6">
                  <p className="text-xs font-mono text-[var(--accent-secondary)]">{edu.status}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{edu.institution}</p>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {edu.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="text-[var(--accent-primary)]" aria-hidden="true">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-6">
                Preferred PFE Fields
              </h2>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                {PROFILE.targetRoles.map((role) => (
                  <li key={role} className="py-2 border-b border-[var(--border-subtle)]">
                    {role}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-panel p-6">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {CERTIFICATIONS_NOTE.title}
              </h3>
              <ul className="mt-3 divide-y divide-[var(--border-subtle)]">
                {CERTIFICATIONS_NOTE.entries.map((cert) => (
                  <li key={cert.name} className="py-2.5">
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {cert.name}
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {cert.issuer}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
