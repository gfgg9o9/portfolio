import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';
import { CvDownloadMenu } from '../ui/CvDownloadMenu';

export function FinalCtaSection() {
  return (
    <section
      id="cta"
      className="py-24 md:py-32 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] engineering-grid"
    >
      <div className="editorial-container">
        <div className="max-w-3xl">
          <p className="tech-label mb-4">06 · Final-Year Internship (PFE)</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[34px] sm:text-[48px] md:text-[58px] leading-[1.06] text-[var(--text-primary)]">
            Let&apos;s build something secure.
          </h2>
          <p className="mt-6 text-base md:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Open to final-year engineering internship opportunities in cybersecurity, security operations, network security and security automation. Starting {PROFILE.startDateExact} — {PROFILE.durationPreference}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact by email</span>
            </a>
            <CvDownloadMenu variant="secondary" label="Download CV" />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
