import type { Brand } from "@/shared/types/project";

export interface OtherTabState {
  index: number;
  label: string;
  offsetY: number;
  opacity: number;
  visible: boolean;
}

export interface TabStripProps {
  brand: Brand;
  activeTabLabel?: string;
  otherTabs: OtherTabState[];
}
