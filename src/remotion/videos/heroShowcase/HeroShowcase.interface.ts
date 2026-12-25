import type { Brand } from "@/shared/types/project";

export interface HeroShowcaseProps {
  brand: Brand;
  firstHeadline: string;
  secondHeadline: string;
  screenshotUrl?: string;
}
