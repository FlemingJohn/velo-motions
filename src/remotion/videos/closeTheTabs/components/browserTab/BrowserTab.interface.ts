import type { Brand } from "@/shared/types/project";

export interface BrowserTabProps {
  variant: "active" | "inactive";
  brand?: Brand;
  label?: string;
  offsetY?: number;
  opacity?: number;
}
