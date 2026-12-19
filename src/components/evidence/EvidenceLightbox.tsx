import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ArchitectureDiagramData } from '../../types/portfolio';
import { ArchitectureDiagram } from '../architecture/ArchitectureDiagram';

interface EvidenceLightboxProps {
  diagram: ArchitectureDiagramData | null;
  onClose: () => void;
}

export function EvidenceLightbox({ diagram, onClose }: EvidenceLightboxProps) {
  useEffect(() => {
    if (!diagram) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [diagram, onClose]);

  return (
    <AnimatePresence>
      {diagram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${diagram.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-[#040B14]/88 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-6xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-end mb-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary !py-2 !px-3.5 !text-xs bg-[var(--bg-secondary)]"
                aria-label="Close fullscreen viewer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close (Esc)</span>
              </button>
            </div>
            <ArchitectureDiagram data={diagram} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
