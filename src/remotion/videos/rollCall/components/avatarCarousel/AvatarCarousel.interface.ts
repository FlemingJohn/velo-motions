import type { Brand } from "@/shared/types/project";
import type { CarouselCardState } from "../../useRollCall";

export interface AvatarCarouselProps {
  brand: Brand;
  cards: CarouselCardState[];
}
