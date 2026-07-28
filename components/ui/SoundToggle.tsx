"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={enabled}
      aria-label={enabled ? "Disable sound" : "Enable sound"}
      onClick={() => setEnabled((current) => !current)}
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

