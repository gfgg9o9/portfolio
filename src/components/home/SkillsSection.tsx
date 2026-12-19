import { SKILL_GROUPS } from '../../data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="tech-label mb-3">04 · Technical Skills</p>
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] md:text-[46px] leading-[1.1] text-[var(--text-primary)]">
              Tools, systems &amp; stacks.
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
            Grouped by engineering discipline rather than arbitrary proficiency percentages.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4">
                <span className="tech-label text-[var(--text-muted)]">0{idx + 1}</span>
                <h3 className="mt-1 font-display text-lg md:text-xl font-bold text-[var(--text-primary)]">
                  {group.name}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
                  {group.summary}
                </p>
              </div>
              <div className="lg:col-span-8 lg:pt-5">
                <p className="text-sm font-mono text-[var(--accent-secondary)] leading-relaxed">
                  {group.skills.join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
