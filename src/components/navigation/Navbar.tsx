import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CvDownloadMenu } from '../ui/CvDownloadMenu';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#07111F]/90 backdrop-blur-md border-b border-[var(--border-subtle)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="editorial-container h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single typographic logo */}
          <Link
            to="/"
            className="font-display font-extrabold text-xl tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:text-[var(--accent-secondary)] transition-colors"
            aria-label="Wassim Nasr — Home"
          >
            WN<span className="text-[var(--accent-primary)]">.</span>
          </Link>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent-primary)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop */}
          <div className="hidden md:flex items-center shrink-0">
            <CvDownloadMenu variant="compact" align="right" label="Download CV" />
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 bg-[#040B14]/75 backdrop-blur-sm md:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-[var(--bg-secondary)] border-l border-[var(--border-subtle)] p-6 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display font-extrabold text-xl tracking-tight text-[var(--text-primary)]">
                    WN<span className="text-[var(--accent-primary)]">.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[var(--border-subtle)]">
                  {NAV_ITEMS.map((item, idx) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `py-3.5 flex items-center justify-between font-display text-lg font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--accent-secondary)]'
                            : 'text-[var(--text-primary)] hover:text-[var(--accent-secondary)]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="tech-label text-[var(--text-muted)]">0{idx + 1}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-6 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="btn-secondary w-full !justify-start !text-sm"
                >
                  <Search className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>Quick Jump</span>
                </button>
                <CvDownloadMenu variant="primary" fullWidth label="Download CV" />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
