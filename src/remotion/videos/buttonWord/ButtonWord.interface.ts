import type { Brand } from "@/shared/types/project";

export interface ButtonWordProps {
  brand: Brand;
  beforeWord: string;
  buttonWord: string;
  afterWord?: string;
}
