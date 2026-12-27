import type { CaptionWordState } from "../../DialIn.interface";

export interface DialCaptionProps {
  targetLabel: string;
  prefixWords: CaptionWordState[];
  suffixWords: CaptionWordState[];
  visible: boolean;
  landProgress: number;
  landOffsetY: number;
  landScale: number;
  fontSizePx: number;
  textColor: string;
  mutedColor: string;
}
