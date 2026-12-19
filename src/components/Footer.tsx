import { PROFESSOR_INFO } from '../data/portfolioData';
import { ThemeMode } from '../types/portfolio';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundPulsing: boolean;
  onThemeChange: (next: ThemeMode) => void;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
}

export function Footer({
  theme,
  soundEnabled,
  soundPulsing,
  onThemeChange,
  onToggleSound,
  onOpenOfficeHours,
}: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium text-[var(--ink-primary)]">
              {PROFESSOR_INFO.fullTitle}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)] max-w-sm">
              {PROFESSOR_INFO.role} · {PROFESSOR_INFO.institution}
            </p>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              {PROFESSOR_INFO.office}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--ink-secondary)]">
            <a href="#position" className="hover:text-[var(--ink-primary)] transition-colors">
              DYPCOEI Post
            </a>
            <a href="#subjects" className="hover:text-[var(--ink-primary)] transition-colors">
              Subjects
            </a>
            <a href="#awards" className="hover:text-[var(--ink-primary)] transition-colors">
              Awards
            </a>
            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Office Hours
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-2.5">
            <span className="text-xs text-[var(--ink-muted)]">Preferences</span>
            <div className="flex flex-wrap items-center gap-2">
              <SoundToggle
                enabled={soundEnabled}
                isPulsing={soundPulsing}
                onToggle={onToggleSound}
                idPrefix="footer"
              />
              <ThemeToggle theme={theme} onChange={onThemeChange} idPrefix="footer" compact />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Prof. Julian Vance · DYPCOEI, Varale</p>
          <p>{PROFESSOR_INFO.email}</p>
        </div>
      </div>
    </footer>
  );
}
