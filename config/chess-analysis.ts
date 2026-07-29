import type { AnalysisPreset } from "@/lib/archive/types";

export const ANALYSIS_PRESETS: Record<
  AnalysisPreset,
  { depth: number; multiPv: number; label: string; description: string }
> = {
  quick: {
    depth: 10,
    multiPv: 1,
    label: "Quick",
    description: "A fast draft review on the local device.",
  },
  standard: {
    depth: 14,
    multiPv: 2,
    label: "Standard",
    description: "Balanced local analysis for publishing.",
  },
  deep: {
    depth: 18,
    multiPv: 3,
    label: "Deep",
    description: "A slower, explicitly requested local review.",
  },
};

export const CLASSIFICATION_THRESHOLDS = {
  best: 12,
  excellent: 35,
  good: 90,
  inaccuracy: 180,
  mistake: 350,
  brilliantMaximumLoss: 18,
  brilliantMinimumAlternativeGap: 90,
  brilliantMaximumStartingAdvantage: 550,
  sacrificeMinimumValue: 2,
} as const;

export const MATE_EQUIVALENT_CP = 100_000;
