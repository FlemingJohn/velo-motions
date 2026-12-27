import type { Brand } from "@/shared/types/project";

export interface FeatureWallProps {
  brand: Brand;
  features: string[];
}

export interface WallPillState {
  key: string;
  visibleText: string;
}

export interface WallRowState {
  key: string;
  offsetX: number;
  isMuted: boolean;
  pills: WallPillState[];
}
