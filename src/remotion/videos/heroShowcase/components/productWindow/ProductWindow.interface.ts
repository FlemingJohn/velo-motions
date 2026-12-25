import type { Brand } from "@/shared/types/project";

export interface ProductWindowProps {
  brand: Brand;
  screenshotUrl?: string;
  offsetY: number;
  frame: number;
  fps: number;
}
