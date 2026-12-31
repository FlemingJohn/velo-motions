import type { Brand } from "@/shared/types/project";

export interface DrumCardItem {
  tag: string;
  title: string;
}

export interface DrumRollProps {
  brand: Brand;
  leftText: string;
  rightText: string;
  items: DrumCardItem[];
  selectedIndex?: number;
}

export interface DrumCardSlotState {
  key: string;
  tag: string;
  title: string;
  avatarTone: number;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  rotateX: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isSelectedHighlight: number;
}
