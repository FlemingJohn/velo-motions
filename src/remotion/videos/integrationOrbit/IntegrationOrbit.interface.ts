import type { Brand } from "@/shared/types/project";

export interface IntegrationNodeInput {
  label: string;
  icon?: string;
}

export interface IntegrationOrbitProps {
  brand: Brand;
  nodes?: IntegrationNodeInput[];
}

export interface OrbitRingState {
  key: string;
  diameterPx: number;
  borderOpacity: number;
  scale: number;
}

export interface OrbitNodeState {
  key: string;
  label: string;
  iconKey: string;
  useMonogram: boolean;
  offsetX: number;
  offsetY: number;
  scale: number;
  opacity: number;
}
