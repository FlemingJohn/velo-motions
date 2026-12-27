import type { ScrambleGlyph } from "../../DecodeDrop.interface";

export interface ScrambleRowProps {
  glyphs: ScrambleGlyph[];
  offsetX: number;
  offsetY: number;
  opacity: number;
  blurX: number;
  filterId: string;
  color: string;
}
