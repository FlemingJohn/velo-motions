import type { Brand } from "@/shared/types/project";

export interface LeadsFlyByProps {
  brand: Brand;
  headline: string;
  names: string[];
}

export interface LeadPillState {
  id: string;
  name: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  blur: number;
  zIndex: number;
  toneIndex: number;
}
