import { useState, useRef, useEffect } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CV_DATA } from '../../data/cv';

interface CvDownloadMenuProps {
  variant?: 'primary' | 'secondary' | 'compact';
  label?: string;
  align?: 'left' | 'right';
  fullWidth?: boolean;
}

export function CvDownloadMenu({
  variant = 'secondary',
  label = 'Download CV',
  align = 'left',
  fullWidth = false,
}: CvDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const btnClasses =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'compact'
        ? 'btn-secondary !py-2 !px-4 !text-sm'
        : 'btn-secondary';

  return (
    <div ref={containerRef} className={`relative ${fullWidth ? 'w-full' : 'inline-block'}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`${btnClasses} ${fullWidth ? 'w-full !justify-between' : ''} whitespace-nowrap shrink-0`}
      >
        <span className="inline-flex items-center gap-2">
          <Download className={variant === 'compact' ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />
          <span>{label}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Choose CV language"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute z-50 mt-2 w-60 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden ${
              align === 'right' ? 'right-0' : 'left-0'
            } ${fullWidth ? '!w-full' : ''}`}
          >
            <a
              role="menuitem"
              href={CV_DATA.en.pdfPath}
              download={CV_DATA.en.pdfFilename}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--bg-surface)] transition-colors border-b border-[var(--border-subtle)]"
            >
              <div>
                <div className="text-sm font-medium text-[var(--text-primary)]">English (PDF)</div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">ATS-friendly · A4</div>
              </div>
              <Download className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" aria-hidden="true" />
            </a>
            <a
              role="menuitem"
              href={CV_DATA.fr.pdfPath}
              download={CV_DATA.fr.pdfFilename}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--bg-surface)] transition-colors"
            >
              <div>
                <div className="text-sm font-medium text-[var(--text-primary)]">Français (PDF)</div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">Optimisé ATS · A4</div>
              </div>
              <Download className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
