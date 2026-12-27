import type { Brand } from "@/shared/types/project";

export interface StatusLoaderPillProps {
  brand: Brand;
  label: string;
  opacity: number;
  scale: number;
  labelOpacity: number;
  labelBlur: number;
  iconOpacity: number;
  iconScale: number;
  ringCircumference: number;
  ringDashOffset: number;
  ringRotation: number;
  checkLength: number;
  checkDashOffset: number;
}
