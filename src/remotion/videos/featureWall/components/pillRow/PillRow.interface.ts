import type { WallPillState } from "../../FeatureWall.interface";

export interface PillRowProps {
  pills: WallPillState[];
  offsetX: number;
  isMuted: boolean;
  textColor: string;
  mutedColor: string;
  side?: "full" | "left" | "right";
}
