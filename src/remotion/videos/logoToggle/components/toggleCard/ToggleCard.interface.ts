import type { Brand } from "@/shared/types/project";

export interface ToggleCardProps {
  brand: Brand;
  label: string;
  cardScale: number;
  cardOpacity: number;
  cardOffsetY: number;
  cardBlur: number;
  cardPaddingX: number;
  cardRadius: number;
  contentMaxWidth: number;
  contentGap: number;
  contentOpacity: number;
  contentOffsetX: number;
  contentBlur: number;
  logoScale: number;
  logoOpacity: number;
  toggleProgress: number;
  knobStretchX: number;
  knobScale: number;
  glowOpacity: number;
  glowScale: number;
}
