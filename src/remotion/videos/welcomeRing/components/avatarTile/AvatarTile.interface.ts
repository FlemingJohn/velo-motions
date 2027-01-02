import type {
  AvatarTileTone,
  AvatarTileVariant,
} from "../../WelcomeRing.interface";

export interface AvatarTileProps {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  blurValue: string;
  zIndex: number;
  tone: AvatarTileTone;
  variant: AvatarTileVariant;
  cardColor: string;
  accentColor: string;
}
