import type { Brand } from "@/shared/types/project";

export interface LeadLetterState {
  char: string;
  color: string;
}

export interface RestWordState {
  text: string;
  color: string;
  clipRight: number;
  offsetXEm: number;
  opacity: number;
}

export interface ExpandLineProps {
  brand: Brand;
  leadLetters: LeadLetterState[];
  leadScale: number;
  leadClipRight: number;
  lineShiftEm: number;
  restShiftEm: number;
  fontSize: number;
  restWords: RestWordState[];
}
