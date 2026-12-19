import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight, Search } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export function Footer({ onOpenCommandPalette }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] py-14">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display font-extrabold text-2xl tracking-tight text-[var(--text-primary)] inline-block mb-3"
            >
              WN<span className="text-[var(--accent-primary)]">.</span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              {PROFILE.roleSummary} Seeking a 6-month PFE internship starting {PROFILE.startDateExact}.
            </p>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              {PROFILE.location} <span aria-hidden="true">·</span> Remote-ready for international teams
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-mono tracking-wider text-[var(--text-muted)] mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Projects', to: '/projects' },
                { label: 'About', to: '/about' },
                { label: 'Resume', to: '/resume' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-mono tracking-wider text-[var(--text-muted)] mb-4">
              Connect
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="mt-5 inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Command palette (Ctrl / Cmd + K)</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; SVG diagrams.</p>
        </div>
      </div>
    </footer>
  );
}
