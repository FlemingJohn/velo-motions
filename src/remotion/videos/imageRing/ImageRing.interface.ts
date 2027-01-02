import type { Brand } from "@/shared/types/project";

export interface ImageRingProps {
  brand: Brand;
  text: string;
}

export type RingTileIcon =
  | "code"
  | "bolt"
  | "layers"
  | "cloud"
  | "chart"
  | "git"
  | "chat"
  | "db"
  | "mail"
  | "shield";

export interface RingTileState {
  key: string;
  icon: RingTileIcon;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  iconOpacity: number;
  zIndex: number;
  shadowAlpha: number;
}

export interface HeadlineWordState {
  key: string;
  word: string;
  opacity: number;
  crisp: number;
  offsetY: number;
}
