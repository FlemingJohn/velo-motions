export type AppTileIcon = "mail" | "chat" | "calendar";

export interface AppTileProps {
  icon: AppTileIcon;
  x: number;
  y: number;
  rotateDeg: number;
  scale: number;
  opacity: number;
  iconColor: string;
}
