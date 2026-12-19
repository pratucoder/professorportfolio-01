import { useCallback, useEffect, useState } from 'react';
import { AwardsVaultSection } from './components/AwardsVaultSection';
import { DypcoeiPostSection } from './components/DypcoeiPostSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfficeHoursModal } from './components/OfficeHoursModal';
import { SubjectsSpecialtySection } from './components/SubjectsSpecialtySection';
import { useReveal } from './hooks/useReveal';
import { OfficeInquiry, ThemeMode } from './types/portfolio';
import {
  INQUIRIES_STORAGE_KEY,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
} from './utils/portfolioLogic';
import {
  playSound,
  resolveInitialSound,
  SOUND_STORAGE_KEY,
} from './utils/soundEngine';

const RIBBON_ITEMS = [
  'dypcoei · varale',
  'associate professor',
  'engineering mechanics',
  'nptel elite gold',
  '3× best teacher',
  '100% pass rate',
];

function RevealBlock({ children }: { children: React.ReactNode }) {
  const { ref, visible } = useReveal(0.08);
  return (
    <div ref={ref} className={`reveal-block ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'faint';
    }
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return resolveInitialSound(localStorage.getItem(SOUND_STORAGE_KEY));
    } catch {
      return true;
    }
  });

  const [soundPulsing, setSoundPulsing] = useState(false);
  const [officeHoursOpen, setOfficeHoursOpen] = useState(false);

  const [inquiries, setInquiries] = useState<OfficeInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage errors
    }
  }, [inquiries]);

  const pulseBars = useCallback(() => {
    setSoundPulsing(true);
    window.setTimeout(() => setSoundPulsing(false), 680);
  }, []);

  const triggerSound = useCallback(
    (effect: Parameters<typeof playSound>[0]) => {
      if (!soundEnabled) return;
      playSound(effect, true);
      pulseBars();
    },
    [soundEnabled, pulseBars]
  );

  const handleThemeChange = (next: ThemeMode) => {
    if (next === theme) return;
    setTheme(next);
    if (soundEnabled) {
      playSound(next === 'faint' ? 'theme-faint' : 'theme-dark', true);
      pulseBars();
    }
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playSound('theme-faint', true);
      pulseBars();
    }
  };

  const handleOpenOfficeHours = () => {
    setOfficeHoursOpen(true);
    triggerSound('modal-open');
  };

  const handleCloseOfficeHours = () => {
    setOfficeHoursOpen(false);
    triggerSound('modal-close');
  };

  const handleAddInquiry = (record: OfficeInquiry) => {
    setInquiries((prev) => [record, ...prev]);
    triggerSound('success');
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <Navbar
        onOpenOfficeHours={handleOpenOfficeHours}
        onUiClick={() => triggerSound('click')}
      />

      <main>
        <HeroSection
          theme={theme}
          soundEnabled={soundEnabled}
          soundPulsing={soundPulsing}
          onThemeChange={handleThemeChange}
          onToggleSound={handleToggleSound}
          onOpenOfficeHours={handleOpenOfficeHours}
          onUiClick={() => triggerSound('click')}
        />

        {/* Subtle editorial marquee ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface)] py-3.5"
        >
          <div className="animate-marquee flex items-center gap-8 text-xs font-medium text-[var(--ink-muted)] tracking-wide">
            {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{item}</span>
                <span>·</span>
              </span>
            ))}
          </div>
        </div>

        <RevealBlock>
          <DypcoeiPostSection onUiClick={() => triggerSound('tab')} />
        </RevealBlock>

        <RevealBlock>
          <SubjectsSpecialtySection
            soundEnabled={soundEnabled}
            onTriggerPulseFeedback={pulseBars}
          />
        </RevealBlock>

        <RevealBlock>
          <AwardsVaultSection
            onOpenAwardSound={() => triggerSound('modal-open')}
            onCloseAwardSound={() => triggerSound('modal-close')}
          />
        </RevealBlock>
      </main>

      <Footer
        theme={theme}
        soundEnabled={soundEnabled}
        soundPulsing={soundPulsing}
        onThemeChange={handleThemeChange}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={handleOpenOfficeHours}
      />

      <OfficeHoursModal
        open={officeHoursOpen}
        onClose={handleCloseOfficeHours}
        inquiries={inquiries}
        onAddInquiry={handleAddInquiry}
        onDeleteInquiry={(id) => {
          setInquiries((prev) => prev.filter((item) => item.id !== id));
          triggerSound('click');
        }}
      />
    </div>
  );
}
