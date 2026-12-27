import type { Brand } from "@/shared/types/project";

export interface CloseTheTabsProps {
  brand: Brand;
  activeTabLabel?: string;
  otherTabs?: string[];
}
