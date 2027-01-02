import type { Brand } from "@/shared/types/project";

export interface CircleIntroProps {
  brand: Brand;
  introTitle: string;
  introSubtitle?: string;
  firstLine: string;
  secondLine: string;
}
