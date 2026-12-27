import type { Brand } from "@/shared/types/project";
import type { LabelItemState } from "../../VerticalLabelPopIn.interface";

export interface LabelStackProps {
  items: LabelItemState[];
  brand: Brand;
  stackMaxWidth: number;
  stackGap: number;
}
