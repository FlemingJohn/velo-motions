import type { Brand } from "@/shared/types/project";
import type { LeadPillState } from "../../LeadsFlyBy.interface";

export interface LeadPillProps {
  brand: Brand;
  state: LeadPillState;
}
