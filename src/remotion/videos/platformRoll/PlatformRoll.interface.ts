import type { Brand } from "@/shared/types/project";

export interface PlatformItem {
  name: string;
  icon?: string;
}

export interface PlatformRollProps {
  brand: Brand;
  headline: string;
  platforms: PlatformItem[];
  selectedIndex?: number;
}
