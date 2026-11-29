import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface SoundToggleProps {
  soundEnabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ soundEnabled, onToggle }: SoundToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
      title={soundEnabled ? 'Sound ON (click to mute)' : 'Sound OFF (click to enable)'}
      aria-pressed={soundEnabled}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:h-9 sm:w-9 ${
        soundEnabled
          ? 'border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/80 text-[var(--text-muted)] hover:text-[var(--text-primary)]'
      }`}
    >
      {soundEnabled ? (
        <Volume2 aria-hidden="true" className="pointer-events-none h-4 w-4" />
      ) : (
        <VolumeX aria-hidden="true" className="pointer-events-none h-4 w-4" />
      )}
    </motion.button>
  );
}

