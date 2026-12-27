import type { Brand } from "@/shared/types/project";

export interface EchoPillGridProps {
  brand: Brand;
  word: string;
  wallScale: number;
  heroOffsetX: number;
  heroOpacity: number;
  heroBlur: number;
  topRowShift: number;
  bottomRowShift: number;
  nearOpacity: number;
  nearBlur: number;
  farOpacity: number;
  farBlur: number;
}
