import type { Brand } from "@/shared/types/project";

export interface AvatarStatLineProps {
  brand: Brand;
  statLine: string;
  avatarCount?: number;
}
