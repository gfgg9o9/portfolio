import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { CvDownloadMenu } from '../ui/CvDownloadMenu';

const GRID_NODES = [
  { cx: 112, cy: 94 },
  { cx: 294, cy: 62 },
  { cx: 452, cy: 146 },
  { cx: 238, cy: 224 },
  { cx: 386, cy: 292 },
  { cx: 148, cy: 360 },
  { cx: 498, cy: 392 },
  { cx: 312, cy: 446 },
];

const GRID_LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 7],
  [4, 7],
  [6, 7],
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 md:pt-32 md:pb-24 overflow-hidden engineering-grid"
    >
      {/* Subtle radial depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 38%, rgba(57, 139, 250, 0.12) 0%, rgba(7, 17, 31, 0) 52%), linear-gradient(180deg, rgba(7,17,31,0.18) 0%, rgba(7,17,31,0.92) 96%)',
        }}
      />

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="tech-label mb-5"
            >
              Wassim Nasr <span className="text-[var(--text-muted)]" aria-hidden="true">·</span> Cybersecurity Engineering
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold tracking-[-0.035em] text-[var(--text-primary)] leading-[1.02] text-[42px] sm:text-[56px] lg:text-[78px] xl:text-[84px]"
            >
              I build.
              <br />
              I investigate.
              <br />
              <span className="text-[var(--accent-secondary)]">I secure.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 text-base md:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
            >
              {PROFILE.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link to="/projects" className="btn-primary">
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <CvDownloadMenu variant="secondary" label="Download CV" />
            </motion.div>

            {/* Unboxed metadata row (no decorative dots or pills) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[var(--text-secondary)]"
            >
              <span>{PROFILE.location}</span>
              <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
              <span>{PROFILE.availability}</span>
              <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
              <span>{PROFILE.startDate}</span>
              <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
              <span className="text-[var(--text-muted)]">6 months preferred (4 possible)</span>
            </motion.div>
          </div>

          {/* Right column: restrained architectural SVG network graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block lg:col-span-4"
            aria-hidden="true"
          >
            <svg viewBox="0 0 560 510" className="w-full h-auto opacity-90">
              <defs>
                <radialGradient id="hero-node-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(85, 189, 246, 0.3)" />
                  <stop offset="100%" stopColor="rgba(85, 189, 246, 0)" />
                </radialGradient>
              </defs>

              {/* Concentric subtle technical arcs */}
              <circle cx="290" cy="255" r="190" fill="none" stroke="rgba(150,190,230,0.08)" strokeDasharray="3 7" />
              <circle cx="290" cy="255" r="122" fill="none" stroke="rgba(85,189,246,0.14)" />

              {/* Connected node lines */}
              {GRID_LINKS.map(([a, b]) => (
                <line
                  key={`${a}-${b}`}
                  x1={GRID_NODES[a].cx}
                  y1={GRID_NODES[a].cy}
                  x2={GRID_NODES[b].cx}
                  y2={GRID_NODES[b].cy}
                  stroke="rgba(85, 189, 246, 0.24)"
                  strokeWidth="1.2"
                />
              ))}

              {/* Nodes */}
              {GRID_NODES.map((node, idx) => (
                <g key={idx}>
                  <circle cx={node.cx} cy={node.cy} r={idx === 3 || idx === 4 ? 28 : 16} fill="url(#hero-node-glow)" />
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={idx === 3 || idx === 4 ? 5 : 3.5}
                    fill={idx === 3 ? '#55BDF6' : '#398BFA'}
                    stroke="#07111F"
                    strokeWidth="1.5"
                  />
                </g>
              ))}

              {/* Subtle domain labels attached to key nodes */}
              <text x="112" y="78" textAnchor="middle" fill="#70869F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                SIEM
              </text>
              <text x="294" y="46" textAnchor="middle" fill="#70869F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                Network
              </text>
              <text x="238" y="206" textAnchor="middle" fill="#A4B5C8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                SOAR
              </text>
              <text x="386" y="274" textAnchor="middle" fill="#A4B5C8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                AppSec
              </text>
              <text x="498" y="376" textAnchor="middle" fill="#70869F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                APIs
              </text>
              <text x="148" y="382" textAnchor="middle" fill="#70869F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                Linux
              </text>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
