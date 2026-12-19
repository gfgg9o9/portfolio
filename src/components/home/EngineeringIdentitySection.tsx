import { motion } from 'framer-motion';
import { ENGINEERING_IDENTITY } from '../../data/profile';

export function EngineeringIdentitySection() {
  return (
    <section
      id="identity"
      className="py-20 md:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="tech-label mb-3">01 · Engineering Identity</p>
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] md:text-[46px] leading-[1.1] text-[var(--text-primary)] max-w-xl">
              Software discipline meets defensive security.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-sm leading-relaxed">
            Three connected pillars shaping how I analyze telemetry, automate workflows, and build resilient systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--border-subtle)]">
          {ENGINEERING_IDENTITY.map((block, index) => (
            <motion.article
              key={block.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`py-8 md:py-10 md:px-7 ${
                index === 0 ? 'md:pl-0' : 'md:border-l md:border-[var(--border-subtle)]'
              } ${index === ENGINEERING_IDENTITY.length - 1 ? 'md:pr-0' : ''} ${
                index < ENGINEERING_IDENTITY.length - 1 ? 'border-b md:border-b-0 border-[var(--border-subtle)]' : ''
              }`}
            >
              <span className="tech-label text-[var(--text-muted)]">{block.number}</span>
              <h3 className="mt-4 font-display text-xl md:text-2xl font-bold text-[var(--text-primary)] tracking-[-0.015em]">
                {block.title}
              </h3>
              <p className="mt-3 text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {block.description}
              </p>
              <ul className="mt-6 space-y-2 text-xs font-mono text-[var(--text-muted)]">
                {block.focus.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-[var(--accent-primary)]" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
