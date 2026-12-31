import type { Brand } from "@/shared/types/project";

export interface PromptInputProps {
  brand: Brand;
  promptPrefix: string;
  endingWords: string[];
  selectedIndex?: number;
}
