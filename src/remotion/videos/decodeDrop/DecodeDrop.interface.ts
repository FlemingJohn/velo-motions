import type { Brand } from "@/shared/types/project";

export interface DecodeDropProps {
  brand: Brand;
  sentence: string;
  focusWord: string;
}

export interface DecodedWordState {
  text: string;
  isFocus: boolean;
  opacity: number;
  offsetY: number;
  colorMix: number;
  maxWidthEm: number;
  marginRightEm: number;
}

export interface ScrambleGlyph {
  value: string;
  isStacked: boolean;
}

export interface ScrambleRowState {
  glyphs: ScrambleGlyph[];
  offsetX: number;
  offsetY: number;
  opacity: number;
  blurX: number;
}
