import type { Brand } from "@/shared/types/project";
import type { MemberCardState } from "../../TeamWall.interface";

export interface MemberCardProps {
  brand: Brand;
  state: MemberCardState;
}
