import type { Brand } from "@/shared/types/project";
import type { LineRevealState } from "../../useNotificationPop";

export interface NotificationBannerProps {
  brand: Brand;
  title: string;
  body: string;
  timeLabel: string;
  width: number;
  height: number;
  radius: number;
  paddingLeft: number;
  centerOffsetX: number;
  innerTileBgOpacity: number;
  headerOpacity: number;
  headerOffsetY: number;
  lineStates: [
    LineRevealState,
    LineRevealState,
    LineRevealState,
    LineRevealState,
  ];
  exitOffsetX: number;
  exitBlur: number;
  exitOpacity: number;
}
