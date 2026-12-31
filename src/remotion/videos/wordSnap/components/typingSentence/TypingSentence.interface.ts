import type { Brand } from "@/shared/types/project";

export interface TypingSentenceProps {
  brand: Brand;
  fullText: string;
  visibleChars: number;
  blur: number;
  isCompact: boolean;
}
