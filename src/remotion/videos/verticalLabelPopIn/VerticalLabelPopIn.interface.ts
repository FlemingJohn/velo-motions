import type { Brand } from "@/shared/types/project";

export interface VerticalLabelPopInProps {
  brand: Brand;
  headline: string;
  labels: string[];
}

export interface HeadlineWordState {
  text: string;
  opacity: number;
  inkProgress: number;
  offsetY: number;
  scale: number;
  blur: number;
}

export type LabelTone = "light" | "accent" | "primary";

export interface LabelItemState {
  text: string;
  tone: LabelTone;
  height: number;
  gapTop: number;
  scale: number;
  opacity: number;
  blur: number;
  offsetY: number;
}
