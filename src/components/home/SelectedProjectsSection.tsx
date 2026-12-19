import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '../../data/projects';

export function SelectedProjectsSection() {
  const featured = getFeaturedProjects();
  const [soar, ...others] = featured;

  return (
    <section
      id="selected-projects"
      className="py-20 md:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="tech-label mb-3">02 · Selected Projects</p>
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] md:text-[48px] leading-[1.08] text-[var(--text-primary)]">
              Case studies &amp; lab engineering.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all 5 projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Primary spotlight: SOAR Analyst Console */}
        {soar && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="surface-panel group mb-8 overflow-hidden transition-colors duration-200 hover:border-[var(--border-active)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
                    <span className="text-[var(--accent-secondary)]">Project {soar.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{soar.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Featured Engineering Study</span>
                  </div>

                  <h3 className="mt-4 font-display font-bold text-2xl md:text-4xl tracking-[-0.02em] text-[var(--text-primary)] leading-[1.15]">
                    {soar.title}
                  </h3>

                  <p className="mt-4 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                    {soar.shortDescription}
                  </p>

                  <p className="mt-4 text-xs text-[var(--text-muted)] leading-relaxed max-w-xl">
                    {soar.docsNote}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-[var(--text-secondary)]">
                      {soar.technologies.join(' · ')}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Evidence: {soar.evidenceLabel}
                    </p>
                  </div>

                  <Link
                    to={`/projects/${soar.slug}`}
                    className="btn-primary !py-2.5 !px-5 !text-sm shrink-0"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Clean schematic preview panel */}
              <div className="lg:col-span-5 bg-[#060E1B] engineering-grid-dense border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] p-6 md:p-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 280"
                  className="w-full max-w-sm h-auto"
                  role="img"
                  aria-label="Simplified architecture flow of the Independent SOAR Analyst Console"
                >
                  {[
                    { y: 12, label: 'Wazuh Manager', sub: 'Raw alerts source', stroke: 'rgba(150,190,230,0.32)' },
                    { y: 76, label: 'Read-Only SSH', sub: 'Constrained ingestion', stroke: 'rgba(85,189,246,0.48)' },
                    { y: 140, label: 'Python SOAR Console', sub: 'Queue · Cases · VT Lookup', stroke: '#398BFA' },
                    { y: 204, label: 'SQLite Database', sub: 'Alerts · History · Audit Trail', stroke: 'rgba(72,201,154,0.5)' },
                  ].map((box, idx) => (
                    <g key={box.label}>
                      {idx > 0 && (
                        <line
                          x1="180"
                          y1={box.y - 16}
                          x2="180"
                          y2={box.y}
                          stroke="rgba(85,189,246,0.55)"
                          strokeWidth="1.5"
                        />
                      )}
                      <rect
                        x="42"
                        y={box.y}
                        width="276"
                        height="48"
                        rx="7"
                        fill={idx === 2 ? '#143052' : '#0E2036'}
                        stroke={box.stroke}
                        strokeWidth={idx === 2 ? '1.8' : '1.2'}
                      />
                      <text
                        x="180"
                        y={box.y + 21}
                        textAnchor="middle"
                        fill="#EAF2FA"
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Manrope, sans-serif"
                      >
                        {box.label}
                      </text>
                      <text
                        x="180"
                        y={box.y + 37}
                        textAnchor="middle"
                        fill="#A4B5C8"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {box.sub}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary featured projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {others.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="surface-panel group p-6 md:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-[var(--border-active)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
                  <span className="text-[var(--accent-secondary)]">{project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-4 font-display font-bold text-xl text-[var(--text-primary)] tracking-[-0.015em] leading-snug">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-4">
                <p className="text-xs font-mono text-[var(--text-muted)] leading-relaxed">
                  {project.technologies.slice(0, 5).join(' · ')}
                  {project.technologies.length > 5 ? ` · +${project.technologies.length - 5}` : ''}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] text-[var(--text-muted)] truncate">
                    {project.evidenceLabel}
                  </span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
