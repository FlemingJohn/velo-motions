import type { Brand } from "@/shared/types/project";

export interface TriptychWallProps {
  brand: Brand;
  labels: string[];
}

export interface WallPanelMotion {
  index: number;
  label: string;
  columnWidthPx: number;
  columnOffsetXPx: number;
  columnOffsetYPx: number;
  heroHeightPx: number;
  extraTileHeightPx: number;
  tileRadiusPx: number;
  innerTileOffsetPx: number;
  outerTileOffsetPx: number;
  extraTileOpacity: number;
  mutedTintOpacity: number;
  contentOpacity: number;
  contentOffsetYPx: number;
  labelOffsetYPx: number;
  iconOpacity: number;
  stripeScaleX: number;
}
