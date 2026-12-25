import type { Brand } from "@/shared/types/project";

export interface BulletItemState {
  visibleText: string;
  opacity: number;
  settle: number;
  isVisible: boolean;
}

export interface ReplyStreamProps {
  brand: Brand;
  title: string;
  bullets: BulletItemState[];
  closingLine: string;
  opacity: number;
  offsetY: number;
  closingOpacity: number;
}
