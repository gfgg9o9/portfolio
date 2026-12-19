import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowRight, FileDown, Mail, X } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';
import { PROJECTS } from '../../data/projects';
import { PROFILE } from '../../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteAction {
  id: string;
  group: 'Pages' | 'Case Studies' | 'Actions';
  label: string;
  sublabel: string;
  keywords: string;
  run: () => void;
  external?: boolean;
  kind: 'route' | 'download' | 'external';
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const actions = useMemo<PaletteAction[]>(() => {
    const pages: PaletteAction[] = [
      { id: 'home', group: 'Pages', label: 'Home', sublabel: 'Overview, selected work & engineering map', keywords: 'home start landing', kind: 'route', run: () => navigate('/') },
      { id: 'projects', group: 'Pages', label: 'Projects', sublabel: 'All security & software case studies', keywords: 'projects work portfolio', kind: 'route', run: () => navigate('/projects') },
      { id: 'about', group: 'Pages', label: 'About', sublabel: 'Background, principles & education', keywords: 'about bio education epi kebili', kind: 'route', run: () => navigate('/about') },
      { id: 'resume', group: 'Pages', label: 'Resume', sublabel: 'Structured CV & printable view', keywords: 'resume cv experience internships', kind: 'route', run: () => navigate('/resume') },
      { id: 'contact', group: 'Pages', label: 'Contact', sublabel: 'PFE inquiries & direct message form', keywords: 'contact email hire pfe internship', kind: 'route', run: () => navigate('/contact') },
    ];

    const caseStudies: PaletteAction[] = PROJECTS.map((project) => ({
      id: project.slug,
      group: 'Case Studies',
      label: `${project.number}. ${project.title}`,
      sublabel: project.category,
      keywords: `${project.title} ${project.category} ${project.technologies.join(' ')}`,
      kind: 'route',
      run: () => navigate(`/projects/${project.slug}`),
    }));

    const quick: PaletteAction[] = [
      {
        id: 'dl-cv-en',
        group: 'Actions',
        label: 'Download CV — English (PDF)',
        sublabel: 'Wassim_Nasr_CV_EN.pdf · ATS-friendly A4',
        keywords: 'download cv pdf resume english anglais',
        kind: 'download',
        run: () => {
          const link = document.createElement('a');
          link.href = '/Wassim_Nasr_CV_EN.pdf?v=3';
          link.download = 'Wassim_Nasr_CV_EN.pdf';
          link.click();
        },
      },
      {
        id: 'dl-cv-fr',
        group: 'Actions',
        label: 'Télécharger CV — Français (PDF)',
        sublabel: 'Wassim_Nasr_CV_FR.pdf · Optimisé ATS A4',
        keywords: 'download cv pdf resume french francais telecharger',
        kind: 'download',
        run: () => {
          const link = document.createElement('a');
          link.href = '/Wassim_Nasr_CV_FR.pdf?v=3';
          link.download = 'Wassim_Nasr_CV_FR.pdf';
          link.click();
        },
      },
      {
        id: 'email',
        group: 'Actions',
        label: 'Email Wassim',
        sublabel: PROFILE.email,
        keywords: 'email mail contact',
        kind: 'external',
        run: () => {
          window.location.href = `mailto:${PROFILE.email}`;
        },
      },
      {
        id: 'github',
        group: 'Actions',
        label: 'Open GitHub',
        sublabel: PROFILE.githubLabel,
        keywords: 'github code repositories',
        kind: 'external',
        external: true,
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Actions',
        label: 'Open LinkedIn',
        sublabel: PROFILE.linkedinLabel,
        keywords: 'linkedin profile network',
        kind: 'external',
        external: true,
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...pages, ...caseStudies, ...quick];
  }, [navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sublabel.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const getIcon = (action: PaletteAction) => {
    if (action.id === 'dl-cv-en' || action.id === 'dl-cv-fr') return <FileDown className="w-4 h-4 text-[var(--accent-secondary)]" />;
    if (action.id === 'email') return <Mail className="w-4 h-4 text-[var(--accent-secondary)]" />;
    if (action.id === 'github') return <Github className="w-4 h-4 text-[var(--text-secondary)]" />;
    if (action.id === 'linkedin') return <Linkedin className="w-4 h-4 text-[var(--text-secondary)]" />;
    return <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-[#040B14]/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-md shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, case study, or action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                  No matching pages or case studies.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const isActive = idx === activeIndex;
                  const showGroup = idx === 0 || filtered[idx - 1].group !== action.group;
                  return (
                    <div key={action.id}>
                      {showGroup && (
                        <div className="px-4 pt-3 pb-1.5 text-[11px] font-mono tracking-wider text-[var(--text-muted)]">
                          {action.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          action.run();
                          onClose();
                        }}
                        className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors ${
                          isActive
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/60'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                            {action.label}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] truncate">
                            {action.sublabel}
                          </div>
                        </div>
                        <span className="shrink-0">{getIcon(action)}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>Navigate with ↑ ↓ · Open with Enter</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
