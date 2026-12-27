import type { Brand } from "@/shared/types/project";

export interface StatClaimProps {
  brand: Brand;
  fullText: string;
  visibleText: string;
  isCompact: boolean;
}
