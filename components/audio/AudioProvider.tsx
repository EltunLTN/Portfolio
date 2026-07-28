"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { SOUND_ASSETS } from "@/lib/constants";

type SoundCue = keyof typeof SOUND_ASSETS;

interface AudioContextValue {
  enabled: boolean;
  toggle: () => void;
  available: boolean;
  playCue: (cue: SoundCue) => void;
}

const SoundContext = createContext<AudioContextValue | null>(null);
const SOUND_SESSION_KEY = "probabil-sound-enabled";

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const lastCueTime = useRef(0);
  const available = Object.values(SOUND_ASSETS).some(Boolean);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setEnabled(sessionStorage.getItem(SOUND_SESSION_KEY) === "true");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const ambienceSource = SOUND_ASSETS.ambience;
    if (!enabled || !ambienceSource) return;

    const ambience = new Audio(ambienceSource);
    ambience.loop = true;
    ambience.volume = 0.08;
    void ambience.play().catch(() => {
      // Browsers may decline playback even after a gesture; the UI stays usable.
    });
    return () => {
      ambience.pause();
      ambience.removeAttribute("src");
      ambience.load();
    };
  }, [enabled]);

  const playCue = useCallback(
    (cue: SoundCue) => {
      const source = SOUND_ASSETS[cue];
      const now = performance.now();
      if (!enabled || !source || now - lastCueTime.current < 900) return;
      lastCueTime.current = now;
      const audio = new Audio(source);
      audio.volume = cue === "knight" ? 0.16 : 0.1;
      void audio.play().catch(() => {
        // Optional cues fail silently when unavailable or declined.
      });
    },
    [enabled],
  );

  const value = useMemo<AudioContextValue>(
    () => ({
      enabled,
      available,
      playCue,
      toggle: () => {
        setEnabled((current) => {
          const next = !current;
          sessionStorage.setItem(SOUND_SESSION_KEY, String(next));
          return next;
        });
      },
    }),
    [available, enabled, playCue],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useAudio() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}
