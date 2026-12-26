import type { Brand } from "@/shared/types/project";

export interface WordWheelProps {
  brand: Brand;
  fixedPrefix: string;
  words: string[];
  selectedIndex?: number;
}
