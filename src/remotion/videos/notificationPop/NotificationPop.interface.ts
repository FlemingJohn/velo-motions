import type { Brand } from "@/shared/types/project";

export interface NotificationPopProps {
  brand: Brand;
  badgeCount: number;
  title: string;
  body: string;
  timeLabel: string;
}
