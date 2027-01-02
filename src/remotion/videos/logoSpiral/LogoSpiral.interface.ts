import type { Brand } from "@/shared/types/project";

export type SpiralIconKey =
  | "spark"
  | "command"
  | "layers"
  | "globe"
  | "compass"
  | "bolt"
  | "shield"
  | "grid"
  | "wave"
  | "cube";

export interface LogoSpiralProps {
  brand: Brand;
  leadWord: string;
  restText: string;
}

export interface SpiralTileState {
  key: string;
  iconKey: SpiralIconKey;
  label: string;
  offsetX: number;
  offsetY: number;
  sizePx: number;
  radiusPx: number;
  opacity: number;
  zIndex: number;
  blurPx: number;
  surfaceTop: string;
  surfaceBottom: string;
  borderColor: string;
  shadowY: number;
  shadowBlur: number;
  shadowAlpha: number;
  highlightAlpha: number;
  iconOpacity: number;
  iconScale: number;
  tiltDeg: number;
}
