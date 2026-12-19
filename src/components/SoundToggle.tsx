import { Volume2, VolumeX } from 'lucide-react';

interface SoundToggleProps {
  enabled: boolean;
  isPulsing?: boolean;
  onToggle: () => void;
  idPrefix?: string;
}

export function SoundToggle({
  enabled,
  isPulsing = false,
  onToggle,
  idPrefix = 'hero',
}: SoundToggleProps) {
  return (
    <button
      type="button"
      id={`${idPrefix}-sound-toggle`}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute interface sounds' : 'Enable interface sounds'}
      onClick={onToggle}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
        enabled
          ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--ink-primary)]'
          : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
      }`}
    >
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{enabled ? 'Sound On' : 'Muted'}</span>
      {enabled && (
        <span
          aria-hidden="true"
          className={`inline-flex items-end gap-[2px] h-3 w-3 ${
            isPulsing ? 'sound-bars-active' : ''
          }`}
        >
          <span className="w-[2px] h-1.5 rounded-full bg-[var(--accent)] transition-transform duration-150" />
          <span className="w-[2px] h-2.5 rounded-full bg-[var(--accent)] transition-transform duration-150" />
          <span className="w-[2px] h-2 rounded-full bg-[var(--accent)] transition-transform duration-150" />
        </span>
      )}
    </button>
  );
}
