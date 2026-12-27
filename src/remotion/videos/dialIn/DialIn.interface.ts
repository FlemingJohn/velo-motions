import type { Brand } from "@/shared/types/project";

export interface DialInProps {
  brand: Brand;
  targetValue: number;
  unit?: string;
  prefixText?: string;
  suffixText?: string;
}

export interface DialTick {
  key: string;
  label: string;
  angleDeg: number;
  opacity: number;
  isTarget: boolean;
}

export interface CaptionWordState {
  text: string;
  opacity: number;
  blurPx: number;
  colorMix: number;
}
