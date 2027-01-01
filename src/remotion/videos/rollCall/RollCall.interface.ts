import type { Brand } from "@/shared/types/project";

export interface RollCallProps {
  brand: Brand;
  topHeadline: string;
  bottomTitle: string;
  memberCount?: number;
}
