import { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Github } from '../components/ui/BrandIcons';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { useDocumentSeo } from '../lib/seo';
import { ArchitectureDiagram } from '../components/architecture/ArchitectureDiagram';
import { EvidenceLightbox } from '../components/evidence/EvidenceLightbox';
import type { ArchitectureDiagramData } from '../types/portfolio';

const TOC_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem & Objectives' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'implementation', label: 'Implementation' },
  { id: 'evidence', label: 'Evidence & Artifacts' },
  { id: 'decisions', label: 'Engineering Decisions' },
  { id: 'limitations', label: 'Limitations & Roadmap' },
];

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [expandedDiagram, setExpandedDiagram] = useState<ArchitectureDiagramData | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  useDocumentSeo({
    title: project
      ? `${project.title} | Wassim Nasr`
      : 'Case Study | Wassim Nasr',
    description:
      project?.shortDescription ??
      'Cybersecurity and software engineering case study by Wassim Nasr.',
    path: project ? `/projects/${project.slug}` : '/projects',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const sections = TOC_ITEMS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-18% 0px -65% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [slug]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="editorial-container">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        {/* Case Study Header */}
        <header className="pb-12 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
            <span className="text-[var(--accent-secondary)]">Project {project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.timeframe}</span>
          </div>

          <h1 className="mt-4 font-display font-extrabold tracking-[-0.03em] text-[34px] md:text-[56px] leading-[1.06] text-[var(--text-primary)] max-w-4xl">
            {project.title}
          </h1>

          <p className="mt-5 text-base md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-subtle)]">
            <div>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">Role</p>
              <p className="mt-1 text-sm text-[var(--text-primary)] font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">Evidence Scope</p>
              <p className="mt-1 text-sm text-[var(--text-primary)] font-medium">{project.evidenceLabel}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">Links</p>
              <div className="mt-1 flex items-center gap-4">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub Profile</span>
                  </a>
                ) : (
                  <span className="text-sm text-[var(--text-muted)]">Private / Lab docs</span>
                )}
              </div>
            </div>
          </div>

          {project.disclaimer && (
            <div className="mt-8 p-4 md:p-5 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[var(--warning)] mt-0.5 shrink-0" aria-hidden="true" />
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.disclaimer}
              </p>
            </div>
          )}
        </header>

        {/* Main Body + Sticky ToC */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="hidden lg:block lg:col-span-3">
            <nav
              aria-label="Case study table of contents"
              className="sticky top-28 space-y-1.5"
            >
              <p className="text-[11px] font-mono text-[var(--text-muted)] mb-3">On this page</p>
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block py-1.5 text-sm transition-colors ${
                    activeSection === item.id
                      ? 'text-[var(--accent-secondary)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-16 min-w-0">
            {/* Overview */}
            <section id="overview" className="scroll-mt-28">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                Overview
              </h2>
              <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                {project.overview}
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                <p className="text-xs font-mono text-[var(--text-muted)] mb-2">Technologies</p>
                <p className="text-sm font-mono text-[var(--accent-secondary)] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </section>

            {/* Problem & Objectives */}
            <section id="problem" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                Problem &amp; Objectives
              </h2>
              <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                {project.problem}
              </p>
              <ul className="mt-6 space-y-3">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture Diagram */}
            <section id="architecture" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em] mb-6">
                Architecture
              </h2>
              <ArchitectureDiagram
                data={project.architecture}
                onExpand={() => setExpandedDiagram(project.architecture)}
              />
            </section>

            {/* Implementation */}
            <section id="implementation" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                Implementation
              </h2>
              <div className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {project.implementation.map((block, idx) => (
                  <div key={block.title} className="py-6">
                    <div className="flex items-baseline gap-3">
                      <span className="tech-label text-[var(--text-muted)]">0{idx + 1}</span>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {block.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                      {block.description}
                    </p>
                    {block.points && (
                      <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-muted)]">
                        {block.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="text-[var(--accent-primary)]" aria-hidden="true">—</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Representative Full-Stack Projects (Project 05 only) */}
            {project.fullStackShowcase && (
              <section className="pt-10 border-t border-[var(--border-subtle)]">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em] mb-6">
                  Representative Applications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.fullStackShowcase.map((entry) => (
                    <article key={entry.id} className="surface-panel p-6 space-y-3">
                      <p className="tech-label text-[var(--text-muted)]">{entry.domain}</p>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)] font-medium">Problem:</strong> {entry.problem}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)] font-medium">Architecture:</strong> {entry.architecture}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)] font-medium">Security:</strong> {entry.securityNotes}
                      </p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        <strong className="text-[var(--text-secondary)] font-medium">Challenge:</strong> {entry.challenges}
                      </p>
                      <p className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-secondary)]">
                        {entry.stack.join(' · ')}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Evidence & Artifacts */}
            <section id="evidence" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                Evidence &amp; Artifacts
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {project.docsNote}
              </p>

              <div className="mt-6 space-y-6">
                {project.evidence.map((item) => (
                  <div key={item.id} className="surface-panel overflow-hidden">
                    <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {item.status}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-[var(--text-secondary)] mb-4">{item.summary}</p>
                      {item.columns && item.rows && (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-sm">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                                {item.columns.map((col) => (
                                  <th key={col} className="py-2.5 pr-4 font-medium whitespace-nowrap">
                                    {col}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-subtle)]">
                              {item.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`py-3 pr-4 align-top ${
                                        cIdx === 0
                                          ? 'text-[var(--text-primary)] font-medium'
                                          : 'text-[var(--text-secondary)]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {item.code && (
                        <pre className="p-4 rounded-sm bg-[#060E1B] border border-[var(--border-subtle)] overflow-x-auto text-xs font-mono text-[var(--text-secondary)] leading-relaxed">
                          <code>{item.code}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Decisions */}
            <section id="decisions" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                Engineering Decisions
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.engineeringDecisions.map((d) => (
                  <div key={d.decision} className="surface-panel p-6">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {d.decision}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {d.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Limitations & Future Improvements */}
            <section id="limitations" className="scroll-mt-28 pt-10 border-t border-[var(--border-subtle)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Limitations
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.limitations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[var(--warning)]" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Future Improvements
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.futureImprovements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[var(--success)]" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Related projects"
              className="pt-10 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <Link
                to={`/projects/${prevProject.slug}`}
                className="surface-panel p-5 hover:border-[var(--border-active)] transition-colors group"
              >
                <span className="text-xs font-mono text-[var(--text-muted)] inline-flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Previous Case Study
                </span>
                <div className="mt-1.5 font-display font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                  {prevProject.number}. {prevProject.shortTitle}
                </div>
              </Link>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="surface-panel p-5 hover:border-[var(--border-active)] transition-colors sm:text-right group"
              >
                <span className="text-xs font-mono text-[var(--text-muted)] inline-flex items-center gap-1.5 sm:justify-end">
                  Next Case Study
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div className="mt-1.5 font-display font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                  {nextProject.number}. {nextProject.shortTitle}
                </div>
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <EvidenceLightbox diagram={expandedDiagram} onClose={() => setExpandedDiagram(null)} />
    </main>
  );
}
