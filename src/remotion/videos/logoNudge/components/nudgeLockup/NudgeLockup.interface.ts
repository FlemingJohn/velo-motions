import type { Brand } from "@/shared/types/project";

export interface NudgeLockupProps {
  brand: Brand;
  wordmark: string;
  gap: number;
  fontSize: number;
  lockupOffsetX: number;
  wordOffsetY: number;
  wordOpacity: number;
  wordBlur: number;
  badgeScale: number;
  badgeOffsetX: number;
  badgeOffsetY: number;
  badgeOpacity: number;
  badgeBlur: number;
}
