import type { Brand } from "@/shared/types/project";
import type { LetterMotionState } from "../../useLetterSnap";

export interface SnapWordProps {
  brand: Brand;
  letters: LetterMotionState[];
}
