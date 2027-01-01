import type { Brand } from "@/shared/types/project";

export interface ChatBubbleProps {
  brand: Brand;
  senderName: string;
  timeLabel: string;
  message: string;
  statusLabel?: string;
}

export interface TypingDotState {
  opacity: number;
  offsetY: number;
}
