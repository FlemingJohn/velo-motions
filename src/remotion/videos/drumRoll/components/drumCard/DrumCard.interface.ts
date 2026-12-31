import type { Brand } from "@/shared/types/project";
import type { DrumCardSlotState } from "../../DrumRoll.interface";

export interface DrumCardProps {
  brand: Brand;
  state: DrumCardSlotState;
}
