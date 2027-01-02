import type { Brand } from "@/shared/types/project";

export interface SpotlightTextBlockProps {
  brand: Brand;
  leadText: string;
  highlightWord: string;
}

export interface LeadWordMotion {
  text: string;
  offsetY: number;
  opacity: number;
}
