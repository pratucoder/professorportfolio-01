import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFESSOR_INFO } from '../data/portfolioData';
import { useScrollProgress } from '../hooks/useReveal';

interface NavbarProps {
  onOpenOfficeHours: () => void;
  onUiClick: () => void;
}

const NAV_LINKS = [
  { href: '#position', label: 'DYPCOEI Post' },
  { href: '#subjects', label: 'Subjects' },
  { href: '#awards', label: 'Awards' },
];

export function Navbar({ onOpenOfficeHours, onUiClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progress = useScrollProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={onUiClick}
          className="font-display text-lg font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {PROFESSOR_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onUiClick}
              className="hover:text-[var(--ink-primary)] underline-offset-8 hover:underline decoration-[var(--accent)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOfficeHours}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold tracking-wide text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Office Hours
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              onUiClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-2.5 text-[var(--ink-primary)] min-h-[44px] min-w-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle compositor-only scroll reading progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--surface)] px-6 py-4 animate-hero-enter">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  onUiClick();
                  setMobileMenuOpen(false);
                }}
                className="py-3 text-base font-medium text-[var(--ink-primary)] border-b border-[var(--border-hairline)] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOfficeHours();
              }}
              className="mt-4 w-full rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)] min-h-[44px] cursor-pointer"
            >
              Book Office Hours
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
