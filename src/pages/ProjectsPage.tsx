import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useDocumentSeo } from '../lib/seo';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'Security Operations', label: 'Security Ops' },
  { id: 'Security Automation', label: 'Automation' },
  { id: 'Network Security', label: 'Network' },
  { id: 'Application Security', label: 'AppSec' },
  { id: 'Software Engineering', label: 'Software' },
];

export function ProjectsPage() {
  useDocumentSeo({
    title: 'Projects | Wassim Nasr — Cybersecurity & Software Case Studies',
    description:
      'Detailed engineering case studies covering an independent SOAR Analyst Console, SIEM & SOC Monitoring Home Lab, FortiGate IPsec infrastructure, OWASP testing, and full-stack software.',
    path: '/projects',
  });

  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.domainTags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <main className="pt-28 md:pt-36 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="editorial-container">
        <div className="max-w-3xl">
          <p className="tech-label mb-3">Projects Archive</p>
          <h1 className="font-display font-extrabold tracking-[-0.03em] text-[36px] md:text-[56px] leading-[1.06] text-[var(--text-primary)]">
            Engineering case studies &amp; lab builds.
          </h1>
          <p className="mt-5 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
            Every case study documents architecture boundaries, design decisions, limitations, and evidence status transparently — without fabricated metrics or unverified claims.
          </p>
        </div>

        {/* Functional Filter Tabs */}
        <div
          className="mt-12 pb-6 border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by engineering domain"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 text-xs font-mono rounded-sm whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[#050C17] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Case Study List */}
        <div className="divide-y divide-[var(--border-subtle)]">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="py-10 md:py-12 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-3">
                  <span className="tech-label text-[var(--accent-secondary)]">
                    Project {project.number}
                  </span>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{project.category}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{project.timeframe}</p>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <p className="mt-4 text-xs font-mono text-[var(--text-muted)]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                  <p className="text-xs text-[var(--text-muted)] lg:text-right">
                    {project.evidenceLabel}
                  </p>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="btn-secondary !py-2.5 !px-4 !text-sm"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
