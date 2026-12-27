import type { Brand } from "@/shared/types/project";

export interface ChatMessage {
  sender: string;
  text: string;
  isBrand: boolean;
}

export interface ChatConversationProps {
  brand: Brand;
  messages: ChatMessage[];
}

export interface PositionedMessageState {
  id: string;
  sender: string;
  text: string;
  isBrand: boolean;
  align: "left" | "right";
  x: number;
  y: number;
  width: number;
  scale: number;
  opacity: number;
  blur: number;
  zIndex: number;
}
