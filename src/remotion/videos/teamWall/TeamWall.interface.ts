import type { Brand } from "@/shared/types/project";

export type AvatarTone = "primary" | "accent" | "slate" | "neutral" | "warm";

export type AvatarStyle = "monogram" | "silhouette";

export interface TeamMemberItem {
  id?: string;
  name: string;
  role: string;
  handle: string;
  email?: string;
  initials?: string;
  tone?: AvatarTone;
  avatarStyle?: AvatarStyle;
}

export interface TeamWallProps {
  brand: Brand;
  members?: TeamMemberItem[];
}

export interface MemberCardState {
  key: string;
  name: string;
  role: string;
  contact: string;
  secondaryLine: string;
  initials: string;
  tone: AvatarTone;
  avatarStyle: AvatarStyle;
  x: number;
  y: number;
  scale: number;
  blurPx: number;
  opacity: number;
  zIndex: number;
  isHero: boolean;
}
