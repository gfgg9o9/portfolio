import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { ENGINEERING_DOMAINS } from '../../data/skills';
import { getProjectBySlug } from '../../data/projects';

const CENTER_X = 400;
const CENTER_Y = 270;

export function EngineeringMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>('security-operations');
  const [mobileOpenId, setMobileOpenId] = useState<string | null>('security-operations');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedId) {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  const activeId = hoveredId ?? selectedId;
  const selectedDomain = ENGINEERING_DOMAINS.find((d) => d.id === selectedId) ?? null;

  return (
    <section
      id="engineering-map"
      className="py-20 md:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]"
    >
      <div className="editorial-container">
        <div className="mb-12 md:mb-14">
          <p className="tech-label mb-3">03 · Interactive Engineering Map</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] md:text-[46px] leading-[1.1] text-[var(--text-primary)] max-w-xl">
              How my technical domains connect.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Select a domain node to inspect related technologies and case studies. Press Escape to close the detail panel.
            </p>
          </div>
        </div>

        {/* Desktop Interactive SVG Graph */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 surface-panel bg-[#060E1B] engineering-grid-dense p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 800 540"
              className="w-full h-auto"
              role="group"
              aria-label="Interactive Engineering Map connecting Wassim Nasr to six technical domains"
            >
              {/* Subtle orbital guide rings */}
              <ellipse
                cx={CENTER_X}
                cy={CENTER_Y}
                rx="265"
                ry="192"
                fill="none"
                stroke="rgba(150, 190, 230, 0.1)"
                strokeDasharray="4 6"
              />
              <ellipse
                cx={CENTER_X}
                cy={CENTER_Y}
                rx="145"
                ry="105"
                fill="none"
                stroke="rgba(85, 189, 246, 0.08)"
              />

              {/* Connection lines from center node to domains */}
              {ENGINEERING_DOMAINS.map((domain) => {
                const isActive = activeId === domain.id;
                return (
                  <line
                    key={`edge-${domain.id}`}
                    x1={CENTER_X}
                    y1={CENTER_Y}
                    x2={domain.cx}
                    y2={domain.cy}
                    stroke={isActive ? '#55BDF6' : 'rgba(150, 190, 230, 0.22)'}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    style={{ transition: 'stroke 180ms ease, stroke-width 180ms ease' }}
                  />
                );
              })}

              {/* Center node */}
              <g>
                <rect
                  x={CENTER_X - 112}
                  y={CENTER_Y - 40}
                  width="224"
                  height="80"
                  rx="12"
                  fill="#102540"
                  stroke="#398BFA"
                  strokeWidth="1.8"
                />
                <text
                  x={CENTER_X}
                  y={CENTER_Y - 6}
                  textAnchor="middle"
                  fill="#EAF2FA"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Manrope, sans-serif"
                  letterSpacing="0.02em"
                >
                  WASSIM NASR
                </text>
                <text
                  x={CENTER_X}
                  y={CENTER_Y + 15}
                  textAnchor="middle"
                  fill="#55BDF6"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.04em"
                >
                  CYBERSECURITY ENGINEERING
                </text>
              </g>

              {/* Domain nodes */}
              {ENGINEERING_DOMAINS.map((domain) => {
                const isSelected = selectedId === domain.id;
                const isHovered = hoveredId === domain.id;
                const highlighted = isSelected || isHovered;
                const boxW = 196;
                const boxH = 58;

                return (
                  <g
                    key={domain.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${domain.label}: click to view technologies and related projects`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoveredId(domain.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(domain.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => setSelectedId(domain.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(domain.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={domain.cx - boxW / 2}
                      y={domain.cy - boxH / 2}
                      width={boxW}
                      height={boxH}
                      rx="10"
                      fill={isSelected ? '#163558' : highlighted ? '#122B49' : '#0C1C30'}
                      stroke={highlighted ? '#55BDF6' : 'rgba(150, 190, 230, 0.25)'}
                      strokeWidth={isSelected ? 2 : 1.2}
                      style={{ transition: 'fill 160ms ease, stroke 160ms ease' }}
                    />
                    <text
                      x={domain.cx}
                      y={domain.cy - 2}
                      textAnchor="middle"
                      fill="#EAF2FA"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="Manrope, sans-serif"
                    >
                      {domain.label}
                    </text>
                    <text
                      x={domain.cx}
                      y={domain.cy + 15}
                      textAnchor="middle"
                      fill={highlighted ? '#55BDF6' : '#70869F'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {domain.technologies.length} skills · {domain.projectSlugs.length} studies
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-4 surface-panel p-6 md:p-7 flex flex-col justify-between bg-[var(--bg-surface)]">
            <AnimatePresence mode="wait">
              {selectedDomain ? (
                <motion.div
                  key={selectedDomain.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="tech-label text-[var(--accent-secondary)]">Selected Domain</p>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] leading-tight">
                          {selectedDomain.label}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        className="p-1.5 rounded-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
                        aria-label="Close domain detail panel"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {selectedDomain.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                      <h4 className="text-xs font-mono text-[var(--text-muted)] mb-2.5">
                        Technologies &amp; Practices
                      </h4>
                      <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                        {selectedDomain.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                      <h4 className="text-xs font-mono text-[var(--text-muted)] mb-3">
                        Related Case Studies
                      </h4>
                      <div className="space-y-2.5">
                        {selectedDomain.projectSlugs.map((slug) => {
                          const project = getProjectBySlug(slug);
                          if (!project) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/projects/${slug}`}
                              className="group flex items-center justify-between gap-3 py-2.5 px-3.5 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-active)] transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                                  {project.shortTitle}
                                </div>
                                <div className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                                  Project {project.number}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-[11px] font-mono text-[var(--text-muted)]">
                    Tip: Press Esc to clear selection.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-start justify-center h-full py-12"
                >
                  <p className="tech-label text-[var(--text-muted)]">No Domain Selected</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                    Select any connected node
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Click or focus any node on the map and press Enter to explore technologies and matching case studies.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Expandable Modules */}
        <div className="lg:hidden divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {ENGINEERING_DOMAINS.map((domain) => {
            const isOpen = mobileOpenId === domain.id;
            return (
              <div key={domain.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileOpenId(isOpen ? null : domain.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left"
                >
                  <div>
                    <div className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {domain.label}
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {domain.technologies.length} skills · {domain.projectSlugs.length} studies
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--accent-secondary)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 space-y-4">
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {domain.description}
                        </p>
                        <p className="text-xs font-mono text-[var(--text-primary)] leading-relaxed">
                          {domain.technologies.join(' · ')}
                        </p>
                        <div className="flex flex-wrap gap-3 pt-1">
                          {domain.projectSlugs.map((slug) => {
                            const project = getProjectBySlug(slug);
                            if (!project) return null;
                            return (
                              <Link
                                key={slug}
                                to={`/projects/${slug}`}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)]"
                              >
                                <span>{project.shortTitle}</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
