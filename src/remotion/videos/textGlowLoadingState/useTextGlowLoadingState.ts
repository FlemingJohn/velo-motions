import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Brand } from "@/shared/types/project";

export const TEXT_GLOW_LOADING_STATE_DURATION = 96;

const SWEEP_CYCLE_FRAMES = 32;
const SWEEP_ACTIVE_FRAMES = 26;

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

function mixRgb(from: RgbColor, to: RgbColor, ratio: number): RgbColor {
  const t = Math.max(0, Math.min(1, ratio));
  return {
    r: Math.round(from.r + (to.r - from.r) * t),
    g: Math.round(from.g + (to.g - from.g) * t),
    b: Math.round(from.b + (to.b - from.b) * t),
  };
}

function rgba(color: RgbColor, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${clamped.toFixed(3)})`;
}

function getLuminance(color: RgbColor): number {
  return (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
}

function resolveStatusText(statusText: string): string {
  const trimmed = statusText.trim();
  return trimmed.length > 0 ? trimmed : "Analyzing...";
}

function getFontSizePx(text: string): number {
  const length = text.length;
  if (length <= 8) {
    return 76;
  }
  if (length <= 14) {
    return 68;
  }
  if (length <= 22) {
    return 58;
  }
  if (length <= 32) {
    return 48;
  }
  if (length <= 44) {
    return 40;
  }
  return 34;
}

function buildShimmerGradient(
  centerPercent: number,
  halfWidth: number,
  inkColor: string,
  mutedColor: string,
  peakColor: string
): string {
  const outerLeft = centerPercent - halfWidth;
  const innerLeft = centerPercent - halfWidth * 0.45;
  const innerRight = centerPercent + halfWidth * 0.45;
  const outerRight = centerPercent + halfWidth;

  return `linear-gradient(90deg, ${inkColor} 0%, ${inkColor} ${outerLeft.toFixed(2)}%, ${mutedColor} ${innerLeft.toFixed(2)}%, ${peakColor} ${centerPercent.toFixed(2)}%, ${mutedColor} ${innerRight.toFixed(2)}%, ${inkColor} ${outerRight.toFixed(2)}%, ${inkColor} 100%)`;
}

function buildGlowMask(centerPercent: number, halfWidth: number): string {
  const outerLeft = centerPercent - halfWidth;
  const innerLeft = centerPercent - halfWidth * 0.45;
  const innerRight = centerPercent + halfWidth * 0.45;
  const outerRight = centerPercent + halfWidth;

  return `linear-gradient(90deg, transparent ${outerLeft.toFixed(2)}%, rgba(0, 0, 0, 0.55) ${innerLeft.toFixed(2)}%, #000 ${centerPercent.toFixed(2)}%, rgba(0, 0, 0, 0.55) ${innerRight.toFixed(2)}%, transparent ${outerRight.toFixed(2)}%)`;
}

export function useTextGlowLoadingState(statusText: string, brand: Brand) {
  const frame = useCurrentFrame();
  const displayText = resolveStatusText(statusText);

  const whiteRgb: RgbColor = { r: 255, g: 255, b: 255 };
  const bgRgb = parseHex(brand.backgroundColor, { r: 245, g: 245, b: 245 });
  const textRgb = parseHex(brand.textColor, { r: 30, g: 31, b: 34 });
  const secondaryRgb = parseHex(brand.secondaryTextColor, {
    r: 138,
    g: 142,
    b: 148,
  });
  const accentRgb = parseHex(brand.accentColor, { r: 218, g: 222, b: 228 });
  const isLightTheme = getLuminance(bgRgb) >= 0.5;

  const entranceOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const entranceTranslateY = interpolate(frame, [0, 14], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scale = interpolate(frame, [0, 14, TEXT_GLOW_LOADING_STATE_DURATION - 1], [0.986, 1, 1.004], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const cycleFrame = frame % SWEEP_CYCLE_FRAMES;
  const sweepProgress = interpolate(cycleFrame, [0, SWEEP_ACTIVE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const shimmerCenter = interpolate(sweepProgress, [0, 1], [-36, 136]);
  const shimmerHalfWidth = 30;
  const isSweepActive = cycleFrame <= SWEEP_ACTIVE_FRAMES;

  const bandFade = interpolate(
    cycleFrame,
    [0, 3, SWEEP_ACTIVE_FRAMES - 3, SWEEP_ACTIVE_FRAMES],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const inkColor = isLightTheme
    ? rgba(textRgb, 0.94)
    : rgba(whiteRgb, 0.88);
  const mutedRgb = isLightTheme
    ? mixRgb(secondaryRgb, bgRgb, 0.34)
    : mixRgb(secondaryRgb, whiteRgb, 0.25);
  const peakRgb = isLightTheme
    ? mixRgb(secondaryRgb, whiteRgb, 0.68)
    : whiteRgb;

  const mutedColor = rgba(mutedRgb, 0.92);
  const peakColor = rgba(peakRgb, isLightTheme ? 0.95 : 1);

  const shimmerGradient = buildShimmerGradient(
    shimmerCenter,
    shimmerHalfWidth,
    inkColor,
    mutedColor,
    peakColor
  );

  const glowMask = buildGlowMask(shimmerCenter, shimmerHalfWidth * 0.92);
  const glowColor = isLightTheme
    ? rgba(whiteRgb, 0.92)
    : rgba(mixRgb(whiteRgb, accentRgb, 0.25), 0.72);
  const glowOpacity = isSweepActive
    ? entranceOpacity * bandFade * (isLightTheme ? 0.56 : 0.44)
    : 0;

  const driftAngle = (frame / TEXT_GLOW_LOADING_STATE_DURATION) * Math.PI * 2;
  const washShiftX = Math.sin(driftAngle) * 8;
  const washShiftY = Math.cos(driftAngle) * 5;
  const washOpacity = isLightTheme
    ? 0.58 + Math.sin(driftAngle) * 0.1
    : 0.32 + Math.sin(driftAngle) * 0.08;

  const softShadeRgb = isLightTheme
    ? mixRgb(textRgb, bgRgb, 0.88)
    : mixRgb(accentRgb, bgRgb, 0.82);

  const studioGradient = isLightTheme
    ? `radial-gradient(ellipse 68% 64% at 50% 48%, ${rgba(whiteRgb, 0.9)} 0%, ${rgba(whiteRgb, 0.36)} 52%, transparent 82%), radial-gradient(ellipse 56% 52% at 10% 88%, ${rgba(softShadeRgb, 0.5)} 0%, transparent 72%), radial-gradient(ellipse 52% 48% at 92% 14%, ${rgba(softShadeRgb, 0.42)} 0%, transparent 70%), linear-gradient(145deg, ${rgba(whiteRgb, 0.45)} 0%, ${rgba(softShadeRgb, 0.16)} 55%, ${rgba(softShadeRgb, 0.32)} 100%)`
    : `radial-gradient(ellipse 68% 64% at 50% 48%, ${rgba(accentRgb, 0.12)} 0%, transparent 70%), radial-gradient(ellipse 54% 48% at 12% 86%, ${rgba(whiteRgb, 0.05)} 0%, transparent 72%), linear-gradient(145deg, ${rgba(whiteRgb, 0.04)} 0%, transparent 56%, ${rgba(accentRgb, 0.08)} 100%)`;

  const washGradient = isLightTheme
    ? `radial-gradient(ellipse 46% 58% at 50% 50%, ${rgba(whiteRgb, 0.72)} 0%, ${rgba(whiteRgb, 0.24)} 48%, transparent 78%)`
    : `radial-gradient(ellipse 46% 58% at 50% 50%, ${rgba(whiteRgb, 0.11)} 0%, ${rgba(accentRgb, 0.04)} 48%, transparent 78%)`;

  return {
    displayText,
    fontSizePx: getFontSizePx(displayText),
    opacity: entranceOpacity,
    translateY: entranceTranslateY,
    scale,
    shimmerGradient,
    glowMask,
    glowColor,
    glowOpacity,
    studioGradient,
    washGradient,
    washOpacity,
    washShiftX,
    washShiftY,
  };
}
