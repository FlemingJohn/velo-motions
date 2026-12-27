import type { DecodedWordState } from "../../DecodeDrop.interface";

export interface FocusWordProps {
  words: DecodedWordState[];
  offsetX: number;
  opacity: number;
  blurX: number;
  filterId: string;
  textColor: string;
  mutedColor: string;
}
