import type { Brand } from "@/shared/types/project";

export interface BrandLogoProps {
  brand: Brand;
  size: "small" | "medium" | "large";
}
