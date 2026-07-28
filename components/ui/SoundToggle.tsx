"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/components/audio/AudioProvider";

export function SoundToggle() {
  const { enabled, toggle, available } = useAudio();

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={enabled}
      aria-label={
        available
          ? enabled
            ? "Disable sound"
            : "Enable sound"
          : "Toggle sound preference; audio assets are not installed yet"
      }
      title={available ? undefined : "Audio-ready mode — assets coming later"}
      onClick={toggle}
      data-cursor="interactive"
    >
      {enabled ? (
        <Volume2 size={13} aria-hidden="true" />
      ) : (
        <VolumeX size={13} aria-hidden="true" />
      )}
      <span>SOUND {enabled ? "ON" : "OFF"}</span>
    </button>
  );
}
