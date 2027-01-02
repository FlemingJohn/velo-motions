import type { Brand } from "@/shared/types/project";

export interface WelcomeRingProps {
  brand: Brand;
  headline: string;
  avatarCount?: number;
}

export type AvatarTileTone = "charcoal" | "slate" | "deep" | "emerald";

export type AvatarTileVariant = 0 | 1 | 2;

export interface AvatarTileState {
  key: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  blurValue: string;
  zIndex: number;
  tone: AvatarTileTone;
  variant: AvatarTileVariant;
}

export interface HeadlineWordState {
  key: string;
  word: string;
  opacity: number;
  blurValue: string;
  offsetY: number;
}
