import type { Brand } from "@/shared/types/project";

export interface AiChatReplyProps {
  brand: Brand;
  userPrompt: string;
  replyTitle: string;
  bullets: string[];
  closingLine: string;
  followUpMessage: string;
}
