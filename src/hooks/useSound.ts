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

function hasActiveUserGesture(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & {
    userActivation?: { isActive?: boolean; hasBeenActive?: boolean };
  };
  if (nav.userActivation?.hasBeenActive || nav.userActivation?.isActive) {
    return true;
  }
  const ev = window.event;
  if (
    ev &&
    ev.isTrusted &&
    (ev.type === 'click' ||
      ev.type === 'pointerdown' ||
      ev.type === 'pointerup' ||
      ev.type === 'mousedown' ||
      ev.type === 'mouseup' ||
      ev.type === 'touchstart' ||
      ev.type === 'touchend' ||
      ev.type === 'keydown' ||
      ev.type === 'submit')
  ) {
    return true;
  }
  return false;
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
  const resumePromiseRef = useRef<Promise<void> | null>(null);
  const hasInteractedRef = useRef<boolean>(false);
  const isUnlockedRef = useRef<boolean>(false);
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
      if (!resumePromiseRef.current) {
        resumePromiseRef.current = ctx
          .resume()
          .then(() => {
            if (!isUnlockedRef.current && ctx.state === 'running') {
              // Silent 1-sample buffer unlocks hardware output on iOS/Safari
              const buffer = ctx.createBuffer(1, 1, 22050);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.start(0);
              isUnlockedRef.current = true;
            }
          })
          .catch(() => {
            // Keep locked state silent until a valid gesture succeeds
          })
          .finally(() => {
            resumePromiseRef.current = null;
          });
      }
    } else if (!isUnlockedRef.current) {
      isUnlockedRef.current = true;
    }

    return ctx;
  }, []);

  // Unlock AudioContext on the very first genuine user interaction anywhere on the page
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const unlockOnGesture = () => {
      hasInteractedRef.current = true;
      if (!soundEnabledRef.current) return;

      const ctx = ensureContext(true);
      if (ctx && ctx.state === 'running' && isUnlockedRef.current) {
        cleanup();
      } else if (resumePromiseRef.current) {
        resumePromiseRef.current.then(() => {
          if (isUnlockedRef.current) cleanup();
        });
      }
    };

    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'keydown',
      'click',
    ];

    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockOnGesture, true));
    };

    events.forEach((evt) =>
      window.addEventListener(evt, unlockOnGesture, { capture: true, passive: true })
    );

    return cleanup;
  }, [ensureContext]);

  const playSound = useCallback(
    (type: SoundEffectType) => {
      if (!soundEnabledRef.current) return;

      const nowMs = performance.now();
      const last = lastPlayedRef.current[type] ?? 0;
      if (nowMs - last < 65) return; // Prevent overlapping/excessive playback
      lastPlayedRef.current[type] = nowMs;

      const isGesture = hasInteractedRef.current || hasActiveUserGesture();
      if (isGesture) {
        hasInteractedRef.current = true;
      }

      // Avoid creating an AudioContext before the first user gesture (prevents browser autoplay console warnings)
      const ctx = ensureContext(isGesture);
      if (!ctx) return;

      try {
        if (ctx.state === 'running') {
          triggerTone(ctx, type);
        } else if (resumePromiseRef.current) {
          resumePromiseRef.current.then(() => {
            if (!soundEnabledRef.current) return;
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

  const toggleSound = useCallback(() => {
    hasInteractedRef.current = true;
    const next = !soundEnabledRef.current;
    soundEnabledRef.current = next;
    setSoundEnabled(next);

    if (next) {
      // Must initialize/resume synchronously inside the user click gesture (never inside setTimeout)
      const ctx = ensureContext(true);
      if (!ctx) return;
      try {
        if (ctx.state === 'running') {
          triggerConfirmTone(ctx);
        } else if (resumePromiseRef.current) {
          resumePromiseRef.current.then(() => {
            if (!soundEnabledRef.current) return;
            if (ctx.state === 'running') {
              try {
                triggerConfirmTone(ctx);
              } catch {
                // ignore
              }
            }
          });
        }
      } catch {
        // ignore
      }
    }
  }, [ensureContext]);

  return { soundEnabled, toggleSound, playSound };
}
