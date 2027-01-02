import type { Brand } from "@/shared/types/project";

export interface GlintLockupProps {
  brand: Brand;
  wordmark: string;
  fontSizePx: number;
  lockupScale: number;
  lockupOffsetY: number;
  ghostOpacity: number;
  ghostFilter: string;
  crispMask: string;
  glintCenterPercent: number;
  glintOpacity: number;
  glintBandGradient: string;
  glintCoreGradient: string;
  crestMask: string;
  crestOpacity: number;
  crestColor: string;
  crestGlowInner: string;
  crestGlowOuter: string;
}
