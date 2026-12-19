import { useState } from 'react';
import { Download, Printer, FileText, Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from '../components/ui/BrandIcons';
import { PROFILE } from '../data/profile';
import { CV_DATA, type CvLanguage } from '../data/cv';
import { useDocumentSeo } from '../lib/seo';

export function ResumePage() {
  const [lang, setLang] = useState<CvLanguage>('en');
  const cv = CV_DATA[lang];

  useDocumentSeo({
    title: 'Resume | Wassim Nasr — ATS CV (English & Français)',
    description:
      'Download Wassim Nasr’s ATS-friendly cybersecurity engineering CV in English or French PDF format.',
    path: '/resume',
  });

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--border-subtle)] no-print">
          <div>
            <p className="tech-label mb-3">Curriculum Vitae · EN / FR</p>
            <h1 className="font-display font-extrabold tracking-[-0.03em] text-[36px] md:text-[54px] leading-[1.06] text-[var(--text-primary)]">
              Resume
            </h1>
            <p className="mt-3 text-sm md:text-base text-[var(--text-secondary)] max-w-xl">
              Single-column, text-selectable, ATS-friendly A4 PDFs with clickable contact links — available in both English and French.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3.5">
            {/* Language preview switcher */}
            <div
              className="inline-flex p-1 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
              role="tablist"
              aria-label="Select CV language"
            >
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-4 py-1.5 text-xs font-mono rounded-[6px] transition-colors whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[var(--accent-primary)] text-[#050C17] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'fr'}
                onClick={() => setLang('fr')}
                className={`px-4 py-1.5 text-xs font-mono rounded-[6px] transition-colors whitespace-nowrap ${
                  lang === 'fr'
                    ? 'bg-[var(--accent-primary)] text-[#050C17] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Français
              </button>
            </div>

            {/* Direct download controls for both PDF versions + print */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CV_DATA.en.pdfPath}
                download={CV_DATA.en.pdfFilename}
                className={`${lang === 'en' ? 'btn-primary' : 'btn-secondary'} !py-2 !px-4 !text-sm`}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>PDF (English)</span>
              </a>
              <a
                href={CV_DATA.fr.pdfPath}
                download={CV_DATA.fr.pdfFilename}
                className={`${lang === 'fr' ? 'btn-primary' : 'btn-secondary'} !py-2 !px-4 !text-sm`}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>PDF (Français)</span>
              </a>
              <a
                href={cv.mdPath}
                download={cv.mdFilename}
                className="btn-secondary !py-2 !px-3.5 !text-sm"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{cv.labels.downloadMd}</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary !py-2 !px-3.5 !text-sm"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{cv.labels.print}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Single-Column ATS-Structured Preview */}
        <article
          lang={cv.lang}
          className="mt-10 surface-panel p-7 md:p-12 max-w-4xl mx-auto space-y-9 print:border-0 print:bg-white print:text-slate-900 print:p-0 print:mt-0 print:space-y-5"
        >
          <header className="pb-6 border-b border-[var(--border-subtle)] print:border-slate-300">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] print:text-slate-900">
                {cv.name}
              </h2>
              <span className="text-[11px] font-mono text-[var(--text-muted)] no-print">
                {cv.labels.atsBadge}
              </span>
            </div>
            <p className="mt-2 text-sm md:text-base text-[var(--accent-secondary)] font-medium print:text-blue-900">
              {cv.headline}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[var(--text-secondary)] print:text-slate-700">
              <span>{cv.location}</span>
              <a href={PROFILE.phoneHref} className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]">
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.linkedinLabel}</span>
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]">
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.githubLabel}</span>
              </a>
            </div>
          </header>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-3 print:text-slate-900 print:border-slate-300">
              {cv.labels.summary}
            </h3>
            <p className="text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed print:text-slate-800">
              {cv.summary}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-3 print:text-slate-900 print:border-slate-300">
              {cv.labels.availability}
            </h3>
            <div className="rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-4 md:p-5 space-y-1.5 text-sm print:bg-slate-50 print:border-slate-300 print:p-3">
              {cv.availabilityDetails.map((row) => (
                <div key={row.label} className="leading-relaxed">
                  <span className="font-semibold text-[var(--text-primary)] print:text-slate-900">
                    {row.label}:
                  </span>{' '}
                  <span className="text-[var(--text-secondary)] print:text-slate-800">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-4 print:text-slate-900 print:border-slate-300">
              {cv.labels.skills}
            </h3>
            <div className="space-y-2 text-sm">
              {cv.skills.map((row) => (
                <div key={row.label} className="leading-relaxed">
                  <span className="font-semibold text-[var(--text-primary)] print:text-slate-900">
                    {row.label}:
                  </span>{' '}
                  <span className="text-[var(--text-secondary)] print:text-slate-800">
                    {row.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-4 print:text-slate-900 print:border-slate-300">
              {cv.labels.projects}
            </h3>
            <div className="space-y-5">
              {cv.projects.map((p) => (
                <div key={p.title}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-display font-bold text-base text-[var(--text-primary)] print:text-slate-900">
                      {p.title}
                    </h4>
                    <span className="text-xs font-mono text-[var(--accent-secondary)] print:text-blue-900">
                      {p.meta}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-[var(--text-secondary)] print:text-slate-800">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-[var(--accent-primary)] print:text-slate-900" aria-hidden="true">-</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-4 print:text-slate-900 print:border-slate-300">
              {cv.labels.experience}
            </h3>
            <div className="space-y-5">
              {cv.experience.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-display font-bold text-base text-[var(--text-primary)] print:text-slate-900">
                      {item.role}
                    </h4>
                    <span className="text-xs font-mono text-[var(--accent-secondary)] shrink-0 print:text-slate-700">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-[var(--text-secondary)] print:text-slate-800">
                    {item.bullets.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[var(--accent-primary)] print:text-slate-900" aria-hidden="true">-</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-4 print:text-slate-900 print:border-slate-300">
              {cv.labels.education}
            </h3>
            <div className="space-y-3.5">
              {cv.education.map((edu) => (
                <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h4 className="font-display font-bold text-base text-[var(--text-primary)] print:text-slate-900">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 print:text-slate-700">{edu.school}</p>
                  </div>
                  <span className="text-xs font-mono text-[var(--accent-secondary)] shrink-0 print:text-slate-700">
                    {edu.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-3 print:text-slate-900 print:border-slate-300">
              {cv.labels.certifications}
            </h3>
            <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] print:text-slate-800">
              {cv.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span className="text-[var(--accent-primary)] print:text-slate-900" aria-hidden="true">-</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)] mb-3 print:text-slate-900 print:border-slate-300">
              {cv.labels.languages}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] print:text-slate-800">
              {cv.languages}
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
