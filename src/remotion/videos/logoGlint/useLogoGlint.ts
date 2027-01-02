import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Brand } from "@/shared/types/project";

export const LOGO_GLINT_DURATION = 90;

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function parseHex(hex: string, fallback: RgbColor): RgbColor {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;
  if (full.length !== 6) {
    return fallback;
  }
  const value = Number.parseInt(full, 16);
  if (Number.isNaN(value)) {
    return fallback;
  }
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgba(color: RgbColor, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${clamped.toFixed(3)})`;
}

function getLuminance(color: RgbColor): number {
  return (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
}

function getWordmarkFontSize(text: string): number {
  const length = text.length;
  if (length <= 8) {
    return 104;
  }
  if (length <= 12) {
    return 96;
  }
  if (length <= 16) {
    return 82;
  }
  if (length <= 22) {
    return 68;
  }
  return 56;
}

function buildCrestMask(centerPercent: number, halfWidth: number): string {
  const outerLeft = centerPercent - halfWidth;
  const innerLeft = centerPercent - halfWidth * 0.36;
  const innerRight = centerPercent + halfWidth * 0.36;
  const outerRight = centerPercent + halfWidth;

  return `linear-gradient(112deg, transparent ${outerLeft.toFixed(1)}%, rgba(0, 0, 0, 0.52) ${innerLeft.toFixed(1)}%, #000 ${centerPercent.toFixed(1)}%, rgba(0, 0, 0, 0.52) ${innerRight.toFixed(1)}%, transparent ${outerRight.toFixed(1)}%)`;
}

export function useLogoGlint(wordmark: string, brand: Brand) {
  const frame = useCurrentFrame();

  const bgRgb = parseHex(brand.backgroundColor, { r: 245, g: 246, b: 248 });
  const textRgb = parseHex(brand.textColor, { r: 30, g: 34, b: 42 });
  const accentRgb = parseHex(brand.accentColor, { r: 203, g: 213, b: 225 });
  const whiteRgb: RgbColor = { r: 255, g: 255, b: 255 };
  const isLightTheme = getLuminance(bgRgb) >= 0.5;

  const ghostOpacity = interpolate(
    frame,
    [0, 12, 22, 46, 60],
    [0.18, 0.23, 0.24, 0.14, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const ghostBlurPx = interpolate(frame, [0, 22, 56], [2.4, 1.5, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const revealProgress = interpolate(frame, [14, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const revealLead = interpolate(revealProgress, [0, 1], [-24, 136]);
  const revealSolid = revealLead - 26;
  const revealMid = revealLead - 6;
  const revealEdge = revealLead + 14;
  const crispMask =
    frame >= 58
      ? "none"
      : `linear-gradient(112deg, #000 ${revealSolid.toFixed(1)}%, rgba(0, 0, 0, 0.55) ${revealMid.toFixed(1)}%, transparent ${revealEdge.toFixed(1)}%)`;

  const glintProgress = interpolate(frame, [12, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const glintCenterPercent = interpolate(glintProgress, [0, 1], [-22, 122]);
  const glintOpacity = interpolate(
    frame,
    [10, 20, 48, 62],
    [0, isLightTheme ? 0.92 : 0.86, isLightTheme ? 0.88 : 0.82, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const crestMask = buildCrestMask(glintCenterPercent, 22);
  const crestOpacity = interpolate(
    frame,
    [12, 22, 48, 60],
    [0, isLightTheme ? 0.86 : 0.78, isLightTheme ? 0.8 : 0.72, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const settleProgress = interpolate(frame, [14, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const lockupScale = interpolate(settleProgress, [0, 1], [0.986, 1]);
  const lockupOffsetY = interpolate(settleProgress, [0, 1], [6, 0]);

  const washShiftPercent = interpolate(
    frame,
    [0, LOGO_GLINT_DURATION - 1],
    [-22, 18],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const washOpacity = interpolate(
    frame,
    [0, 18, 44, 68, LOGO_GLINT_DURATION - 1],
    [0.26, 0.44, 0.58, 0.34, 0.3],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const studioGradient = isLightTheme
    ? `radial-gradient(ellipse 76% 70% at 32% 24%, ${rgba(whiteRgb, 0.98)} 0%, ${rgba(whiteRgb, 0.56)} 46%, transparent 78%), radial-gradient(ellipse 68% 64% at 88% 92%, ${rgba(textRgb, 0.085)} 0%, ${rgba(textRgb, 0.03)} 48%, transparent 80%), linear-gradient(135deg, ${rgba(whiteRgb, 0.42)} 0%, ${rgba(textRgb, 0.02)} 50%, ${rgba(textRgb, 0.075)} 100%)`
    : `radial-gradient(ellipse 74% 68% at 34% 26%, ${rgba(whiteRgb, 0.08)} 0%, transparent 62%), radial-gradient(ellipse 68% 64% at 84% 88%, ${rgba(accentRgb, 0.14)} 0%, transparent 66%), linear-gradient(135deg, ${rgba(whiteRgb, 0.04)} 0%, transparent 55%, ${rgba(whiteRgb, 0.06)} 100%)`;

  const washGradient = isLightTheme
    ? `radial-gradient(ellipse 38% 76% at 50% 50%, ${rgba(whiteRgb, 0.88)} 0%, ${rgba(whiteRgb, 0.32)} 48%, transparent 78%)`
    : `radial-gradient(ellipse 38% 76% at 50% 50%, ${rgba(whiteRgb, 0.16)} 0%, ${rgba(accentRgb, 0.07)} 48%, transparent 78%)`;

  const glintBandGradient = isLightTheme
    ? `linear-gradient(90deg, transparent 0%, ${rgba(whiteRgb, 0.18)} 28%, ${rgba(whiteRgb, 0.68)} 50%, ${rgba(whiteRgb, 0.18)} 72%, transparent 100%)`
    : `linear-gradient(90deg, transparent 0%, ${rgba(accentRgb, 0.16)} 28%, ${rgba(whiteRgb, 0.42)} 50%, ${rgba(accentRgb, 0.16)} 72%, transparent 100%)`;

  const glintCoreGradient = isLightTheme
    ? `linear-gradient(90deg, transparent 0%, ${rgba(whiteRgb, 0.82)} 50%, transparent 100%)`
    : `linear-gradient(90deg, transparent 0%, ${rgba(whiteRgb, 0.72)} 50%, transparent 100%)`;

  const ghostFilter = isLightTheme
    ? `blur(${ghostBlurPx.toFixed(2)}px) saturate(0.35) contrast(0.76)`
    : `blur(${ghostBlurPx.toFixed(2)}px) saturate(0.4) brightness(1.1)`;

  return {
    fontSizePx: getWordmarkFontSize(wordmark),
    lockupScale,
    lockupOffsetY,
    ghostOpacity,
    ghostFilter,
    crispMask,
    glintCenterPercent,
    glintOpacity,
    glintBandGradient,
    glintCoreGradient,
    crestMask,
    crestOpacity,
    crestColor: isLightTheme ? rgba(whiteRgb, 0.96) : rgba(whiteRgb, 0.98),
    crestGlowInner: isLightTheme ? rgba(whiteRgb, 0.95) : rgba(whiteRgb, 0.78),
    crestGlowOuter: isLightTheme ? rgba(whiteRgb, 0.72) : rgba(accentRgb, 0.46),
    studioGradient,
    washGradient,
    washOpacity,
    washShiftPercent,
  };
}
