import type { Brand } from "@/shared/types/project";

export interface AppBadgeIconProps {
  brand: Brand;
  badgeCount: number;
  opacity: number;
  blur: number;
  scale: number;
  offsetX: number;
  badgeScale: number;
  badgeOpacity: number;
}
