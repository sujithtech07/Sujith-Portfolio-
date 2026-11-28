import { useCallback, useEffect, useRef, useState } from 'react';

export type SoundEffectType = 'click' | 'nav' | 'navSoft' | 'theme' | 'carousel' | 'project' | 'contact';

const STORAGE_KEY = 'sujith-sound';

function getInitialSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'false') return false;
    if (stored === 'true') return true;
    return true; // Default ON
  } catch {
    return true;
  }
}

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastPlayedRef = useRef<Record<string, number>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtxRef.current = new AudioContextClass();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playSound = useCallback(
    (type: SoundEffectType) => {
      if (!soundEnabled) return;

      const nowMs = performance.now();
      const last = lastPlayedRef.current[type] ?? 0;
      if (nowMs - last < 65) return; // Prevent overlapping/excessive playback
      lastPlayedRef.current[type] = nowMs;

      const ctx = ensureContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        switch (type) {
          case 'click': {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
            gain.gain.setValueAtTime(0.75, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
            osc.start(now);
            osc.stop(now + 0.06);
            break;
          }
          case 'nav': {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.065);
            gain.gain.setValueAtTime(0.7, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
            osc.start(now);
            osc.stop(now + 0.08);
            break;
          }
          case 'navSoft': {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.45, now + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
            osc.start(now);
            osc.stop(now + 0.06);
            break;
          }
          case 'theme': {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(360, now);
            osc.frequency.exponentialRampToValueAtTime(540, now + 0.08);
            gain.gain.setValueAtTime(0.72, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.11);
            break;
          }
          case 'carousel': {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(310, now);
            osc.frequency.exponentialRampToValueAtTime(440, now + 0.055);
            gain.gain.setValueAtTime(0.55, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
            osc.start(now);
            osc.stop(now + 0.075);
            break;
          }
          case 'project': {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(480, now);
            osc.frequency.exponentialRampToValueAtTime(720, now + 0.075);
            gain.gain.setValueAtTime(0.75, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
            osc.start(now);
            osc.stop(now + 0.1);
            break;
          }
          case 'contact': {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, now);
            osc.frequency.setValueAtTime(783.99, now + 0.055);
            gain.gain.setValueAtTime(0.75, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            osc.start(now);
            osc.stop(now + 0.15);
            break;
          }
        }
      } catch {
        // Ignore audio errors
      }
    },
    [soundEnabled, ensureContext]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Play a gentle confirmation tone when turning ON
        setTimeout(() => {
          const ctx = ensureContext();
          if (!ctx) return;
          try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(480, now);
            osc.frequency.exponentialRampToValueAtTime(640, now + 0.07);
            gain.gain.setValueAtTime(0.7, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            osc.start(now);
            osc.stop(now + 0.1);
          } catch {
            // ignore
          }
        }, 10);
      }
      return next;
    });
  }, [ensureContext]);

  return { soundEnabled, toggleSound, playSound };
}

