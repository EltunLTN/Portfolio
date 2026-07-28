export type PerformanceQuality = "low" | "medium" | "high";

export interface DieInteractionProps {
  activationCount: number;
  onActivate: () => void;
  onHoverChange?: (hovered: boolean) => void;
}

export interface CubeNavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

