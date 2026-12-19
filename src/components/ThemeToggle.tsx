import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../types/portfolio';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
  idPrefix?: string;
  compact?: boolean;
}

export function ThemeToggle({
  theme,
  onChange,
  idPrefix = 'hero',
  compact = false,
}: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-1 ${
        compact ? 'text-xs' : 'text-xs'
      }`}
    >
      <button
        type="button"
        id={`${idPrefix}-theme-faint`}
        aria-pressed={theme === 'faint'}
        onClick={() => onChange('faint')}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
          theme === 'faint'
            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Faint</span>
      </button>
      <button
        type="button"
        id={`${idPrefix}-theme-dark`}
        aria-pressed={theme === 'dark'}
        onClick={() => onChange('dark')}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
          theme === 'dark'
            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
