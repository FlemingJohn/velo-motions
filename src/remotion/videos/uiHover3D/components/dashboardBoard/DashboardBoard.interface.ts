import type { Brand } from "@/shared/types/project";

export interface DashboardBoardProps {
  brand: Brand;
  frame: number;
  getCardLift: (index: number) => number;
}
