import type { Brand } from "@/shared/types/project";

export type DockIconKind = "folder" | "mail" | "calendar" | "sliders";

export interface DockTileProps {
  brand: Brand;
  isHero?: boolean;
  iconKind?: DockIconKind;
  offsetX?: number;
  offsetY?: number;
  scale?: number;
  glowOpacity?: number;
  shadowStrength?: number;
}
