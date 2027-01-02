import type { RingTileIcon } from "../../ImageRing.interface";

export interface RingTileProps {
  icon: RingTileIcon;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  iconOpacity: number;
  zIndex: number;
  shadowAlpha: number;
  cardColor: string;
  textColor: string;
}
