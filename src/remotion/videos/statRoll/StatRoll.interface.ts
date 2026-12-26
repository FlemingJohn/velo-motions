import type { Brand } from "@/shared/types/project";

export interface StatRollProps {
  brand: Brand;
  prefixText: string;
  targetValue: number;
  suffix?: string;
  trailingText?: string;
}

export interface HeadlineWordState {
  text: string;
  offsetY: number;
  offsetX: number;
  opacity: number;
  blur: number;
}

export interface DigitReelState {
  id: string;
  kind: "digit";
  position: number;
  blurY: number;
  opacity: number;
  hideZero: boolean;
  revealWidth: number;
}

export interface SeparatorReelState {
  id: string;
  kind: "separator";
  char: string;
  opacity: number;
}

export type StatTokenState = DigitReelState | SeparatorReelState;
