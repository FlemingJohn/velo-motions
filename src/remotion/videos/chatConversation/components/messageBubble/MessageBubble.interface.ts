import type { Brand } from "@/shared/types/project";
import type { PositionedMessageState } from "../../ChatConversation.interface";

export interface MessageBubbleProps {
  brand: Brand;
  state: PositionedMessageState;
}
