import type { Brand } from "@/shared/types/project";
import type { AvatarItemState } from "../../useAvatarStatLine";

export interface AvatarStackProps {
  brand: Brand;
  avatars: AvatarItemState[];
}
