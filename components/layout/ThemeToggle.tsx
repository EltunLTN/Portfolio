"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemePreference } from "./ThemeProvider";

const ORDER: ThemePreference[] = ["system", "light", "dark"];
const LABELS: Record<ThemePreference, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

export function ThemeToggle() {
  const { preference, setPreference } = useTheme();
  const next =
    ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length] ?? "system";
  const Icon =
    preference === "light" ? Sun : preference === "dark" ? Moon : Monitor;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setPreference(next)}
      aria-label={`Theme is ${LABELS[preference]}. Switch to ${LABELS[next]}.`}
      title={`Theme: ${LABELS[preference]}`}
    >
      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
      <span>{LABELS[preference]}</span>
    </button>
  );
}
