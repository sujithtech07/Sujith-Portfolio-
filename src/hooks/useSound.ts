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

function getAudioContextClass(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ||
    null
  );
}

function hasActiveUserActivation(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & {
    userActivation?: { isActive?: boolean; hasBeenActive?: boolean };
  };
  return Boolean(nav.userActivation?.hasBeenActive || nav.userActivation?.isActive);
}

function playSilentUnlockBuffer(ctx: AudioContext): void {
  try {
    const sampleRate = ctx.sampleRate && ctx.sampleRate > 0 ? ctx.sampleRate : 44100;
    const buffer = ctx.createBuffer(1, 1, sampleRate);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.onended = () => {
      try {
        source.disconnect();
      } catch {
        // ignore disconnect errors
      }
    };
    source.start(0);
  } catch {
    // ignore silent unlock errors
  }
}

function triggerTone(ctx: AudioContext, type: SoundEffectType): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.onended = () => {
    try {
      osc.disconnect();
      gain.disconnect();
    } catch {
      // ignore disconnect errors
    }
  };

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
}

function triggerConfirmTone(ctx: AudioContext): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.onended = () => {
    try {
      osc.disconnect();
      gain.disconnect();
    } catch {
      // ignore disconnect errors
    }
  };
  osc.type = 'sine';
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.07);
  gain.gain.setValueAtTime(0.7, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const resumePromiseRef = useRef<Promise<boolean> | null>(null);
  const hasInteractedRef = useRef<boolean>(false);
  const isUnlockedRef = useRef<boolean>(false);
  const suspendedByVisibilityRef = useRef<boolean>(false);
  const lastPlayedRef = useRef<Record<string, number>>({});

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  const ensureContext = useCallback((allowCreate: boolean): AudioContext | null => {
    if (typeof window === 'undefined') return null;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      if (!allowCreate) return null;
      const AudioContextClass = getAudioContextClass();
      if (!AudioContextClass) return null;
      try {
        audioCtxRef.current = new AudioContextClass();
        isUnlockedRef.current = false;
      } catch {
        return null;
      }
    }

    const ctx = audioCtxRef.current;

    if (ctx.state !== 'running') {
      // Trigger silent 1-sample unlock + resume synchronously inside user gesture
      playSilentUnlockBuffer(ctx);
      if (!resumePromiseRef.current) {
        resumePromiseRef.current = ctx
          .resume()
          .then(() => {
            if (ctx.state === 'running') {
              isUnlockedRef.current = true;
              return true;
            }
            return false;
          })
          .catch(() => false)
          .finally(() => {
            resumePromiseRef.current = null;
          });
      }
    } else if (!isUnlockedRef.current) {
      isUnlockedRef.current = true;
    }

    return ctx;
  }, []);

  // Unlock AudioContext on genuine user interactions (avoid pointerup, which Safari rejects for audio)
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let cancelled = false;
    const events: Array<keyof DocumentEventMap> = ['touchend', 'click', 'keydown'];

    const removeGestureListeners = () => {
      events.forEach((evt) => document.removeEventListener(evt, unlockOnGesture, true));
    };

    const addGestureListeners = () => {
      events.forEach((evt) =>
        document.addEventListener(evt, unlockOnGesture, { capture: true, passive: true })
      );
    };

    const unlockOnGesture = () => {
      hasInteractedRef.current = true;
      if (!soundEnabledRef.current) return;

      const ctx = ensureContext(true);
      if (ctx && ctx.state === 'running') {
        isUnlockedRef.current = true;
        removeGestureListeners();
      } else if (resumePromiseRef.current) {
        resumePromiseRef.current.then((running) => {
          if (!cancelled && running) {
            removeGestureListeners();
          }
        });
      }
    };

    addGestureListeners();

    const handleVisibilityChange = () => {
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state === 'closed') return;

      if (document.hidden) {
        if (ctx.state === 'running') {
          suspendedByVisibilityRef.current = true;
          ctx.suspend().catch(() => {});
        }
      } else if (soundEnabledRef.current && suspendedByVisibilityRef.current) {
        suspendedByVisibilityRef.current = false;
        ctx
          .resume()
          .then(() => {
            if (!cancelled && ctx.state !== 'running') {
              isUnlockedRef.current = false;
              addGestureListeners();
            }
          })
          .catch(() => {
            if (!cancelled) {
              isUnlockedRef.current = false;
              addGestureListeners();
            }
          });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      removeGestureListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [ensureContext]);

  const playSound = useCallback(
    (type: SoundEffectType) => {
      if (!soundEnabledRef.current) return;

      const nowMs = performance.now();
      const last = lastPlayedRef.current[type] ?? 0;
      if (nowMs - last < 65) return; // Prevent overlapping/excessive playback
      lastPlayedRef.current[type] = nowMs;

      const isGesture = hasInteractedRef.current || hasActiveUserActivation();
      if (isGesture) {
        hasInteractedRef.current = true;
      }

      // Lazily create AudioContext only after a genuine user interaction
      const ctx = ensureContext(isGesture);
      if (!ctx) return;

      try {
        if (ctx.state === 'running') {
          triggerTone(ctx, type);
        } else if (resumePromiseRef.current) {
          resumePromiseRef.current.then((running) => {
            if (!soundEnabledRef.current || !running) return;
            if (ctx.state === 'running') {
              try {
                triggerTone(ctx, type);
              } catch {
                // ignore
              }
            }
          });
        }
      } catch {
        // Ignore audio errors
      }
    },
    [ensureContext]
  );

  const toggleSound = useCallback(async () => {
    hasInteractedRef.current = true;
    const next = !soundEnabledRef.current;

    if (!next) {
      soundEnabledRef.current = false;
      suspendedByVisibilityRef.current = false;
      setSoundEnabled(false);
      return;
    }

    // Lazily create and resume AudioContext synchronously inside the click/tap gesture
    const ctx = ensureContext(true);
    if (!ctx) {
      soundEnabledRef.current = false;
      setSoundEnabled(false);
      return;
    }

    try {
      if (ctx.state !== 'running') {
        const running = resumePromiseRef.current ? await resumePromiseRef.current : false;
        if (!running && (ctx.state as string) !== 'running') {
          await ctx.resume();
        }
      }

      if (ctx.state !== 'running') {
        soundEnabledRef.current = false;
        setSoundEnabled(false);
        return;
      }

      soundEnabledRef.current = true;
      setSoundEnabled(true);
      triggerConfirmTone(ctx);
    } catch {
      soundEnabledRef.current = false;
      setSoundEnabled(false);
    }
  }, [ensureContext]);

  return { soundEnabled, toggleSound, playSound };
}
