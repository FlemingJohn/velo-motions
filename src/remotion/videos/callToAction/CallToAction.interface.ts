import type { Brand } from "@/shared/types/project";

export interface CallToActionProps {
  brand: Brand;
  buttonLabel: string;
  bottomText?: string;
}
