import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../../data/experience';

export function BackgroundSection() {
  return (
    <section
      id="background"
      className="py-20 md:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="tech-label mb-3">05 · Professional Background</p>
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] md:text-[46px] leading-[1.1] text-[var(--text-primary)]">
              Experience &amp; education.
            </h2>
          </div>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open full resume</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Experience column */}
          <div className="lg:col-span-7">
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-4 border-b border-[var(--border-subtle)]">
              Experience
            </h3>
            <div className="divide-y divide-[var(--border-subtle)]">
              {EXPERIENCE.map((item) => (
                <article key={item.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {item.role}
                      <span className="text-[var(--text-muted)] font-normal"> · {item.organization}</span>
                    </h4>
                    <span className="text-xs font-mono text-[var(--accent-secondary)] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                  {item.verificationNote && (
                    <p className="mt-2 text-xs text-[var(--text-muted)] italic">
                      {item.verificationNote}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Education column */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-mono tracking-wider text-[var(--text-muted)] pb-4 border-b border-[var(--border-subtle)]">
              Education
            </h3>
            <div className="divide-y divide-[var(--border-subtle)]">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="py-6">
                  <p className="text-xs font-mono text-[var(--accent-secondary)]">{edu.status}</p>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                  <p className="mt-2.5 text-xs text-[var(--text-muted)] leading-relaxed">
                    {edu.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
