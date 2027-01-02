import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Brand } from "@/shared/types/project";

export const GLOW_SWEEP_DURATION = 83;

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

function resolveDisplayText(text: string, productName: string): string {
  const trimmed = text.trim();
  if (trimmed.length > 0) {
    return trimmed;
  }
  const fallback = productName.trim();
  if (fallback.length > 0) {
    return fallback;
  }
  return "Glow Sweep";
}

function getFontSize(text: string): number {
  const length = text.length;
  if (length <= 7) {
    return 128;
  }
  if (length <= 13) {
    return 112;
  }
  if (length <= 20) {
    return 92;
  }
  if (length <= 28) {
    return 74;
  }
  if (length <= 38) {
    return 58;
  }
  return 46;
}

function buildBandMask(centerPercent: number, halfWidth: number): string {
  const outerLeft = centerPercent - halfWidth;
  const innerLeft = centerPercent - halfWidth * 0.42;
  const innerRight = centerPercent + halfWidth * 0.42;
  const outerRight = centerPercent + halfWidth;

  return `linear-gradient(90deg, transparent ${outerLeft.toFixed(1)}%, rgba(0, 0, 0, 0.58) ${innerLeft.toFixed(1)}%, #000 ${centerPercent.toFixed(1)}%, rgba(0, 0, 0, 0.58) ${innerRight.toFixed(1)}%, transparent ${outerRight.toFixed(1)}%)`;
}

export function useGlowSweep(text: string, brand: Brand) {
  const frame = useCurrentFrame();
  const displayText = resolveDisplayText(text, brand.productName);

  const bgRgb = parseHex(brand.backgroundColor, { r: 245, g: 246, b: 248 });
  const textRgb = parseHex(brand.textColor, { r: 44, g: 47, b: 54 });
  const accentRgb = parseHex(brand.accentColor, { r: 226, g: 232, b: 240 });
  const isLightTheme = getLuminance(bgRgb) >= 0.5;

  const enterProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const exitProgress = interpolate(frame, [42, 81], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const isExitPhase = frame >= 38;

  const enterLead = interpolate(enterProgress, [0, 1], [-14, 128]);
  const enterSolid = enterLead - 24;
  const enterFade = enterLead + 14;
  const enterInkMask = `linear-gradient(90deg, #000 ${enterSolid.toFixed(1)}%, transparent ${enterFade.toFixed(1)}%)`;

  const exitCrest = interpolate(exitProgress, [0, 1], [-28, 146]);
  const exitClear = exitCrest - 30;
  const exitSolid = exitCrest + 12;
  const exitInkMask = `linear-gradient(90deg, transparent ${exitClear.toFixed(1)}%, #000 ${exitSolid.toFixed(1)}%)`;

  const inkMask =
    frame < 30
      ? enterInkMask
      : frame < 42
        ? "linear-gradient(90deg, #000 0%, #000 100%)"
        : exitInkMask;

  const inkFadeIn = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inkFadeOut = interpolate(frame, [74, 82], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  const inkOpacity = Math.min(inkFadeIn, inkFadeOut);

  const enterCrestCenter = interpolate(enterProgress, [0, 1], [-22, 124]);
  const enterCrestOpacity = interpolate(frame, [0, 5, 25, 34], [0, 0.94, 0.88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitCrestOpacity = interpolate(frame, [38, 46, 72, 82], [0, 0.96, 0.86, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crestCenter = isExitPhase ? exitCrest : enterCrestCenter;
  const crestOpacity = isExitPhase ? exitCrestOpacity : enterCrestOpacity;
  const crestHalfWidth = isExitPhase ? 26 : 24;
  const crestMask = buildBandMask(crestCenter, crestHalfWidth);
  const bloomOpacity = crestOpacity * (isLightTheme ? 0.82 : 0.6);

  const scale = interpolate(frame, [0, GLOW_SWEEP_DURATION - 1], [0.992, 1.008], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const washShiftPercent = interpolate(
    frame,
    [0, GLOW_SWEEP_DURATION - 1],
    [-26, 26],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );
  const washOpacity = interpolate(frame, [0, 12, 70, 82], [0.24, 0.56, 0.52, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const whiteRgb: RgbColor = { r: 255, g: 255, b: 255 };

  const studioGradient = isLightTheme
    ? `radial-gradient(ellipse 72% 68% at 88% 92%, ${rgba(whiteRgb, 0.96)} 0%, ${rgba(whiteRgb, 0.52)} 48%, transparent 78%), radial-gradient(ellipse 68% 62% at 14% 16%, ${rgba(whiteRgb, 0.82)} 0%, ${rgba(whiteRgb, 0.28)} 52%, transparent 80%), linear-gradient(135deg, ${rgba(whiteRgb, 0.35)} 0%, ${rgba(textRgb, 0.04)} 48%, ${rgba(textRgb, 0.095)} 100%)`
    : `radial-gradient(ellipse 72% 68% at 88% 92%, ${rgba(accentRgb, 0.14)} 0%, transparent 65%), radial-gradient(ellipse 64% 58% at 14% 16%, ${rgba(whiteRgb, 0.09)} 0%, transparent 64%), linear-gradient(135deg, ${rgba(whiteRgb, 0.04)} 0%, transparent 55%, ${rgba(whiteRgb, 0.06)} 100%)`;

  const washGradient = isLightTheme
    ? `radial-gradient(ellipse 36% 72% at 50% 50%, ${rgba(whiteRgb, 0.78)} 0%, ${rgba(whiteRgb, 0.24)} 48%, transparent 76%)`
    : `radial-gradient(ellipse 36% 72% at 50% 50%, ${rgba(whiteRgb, 0.14)} 0%, ${rgba(accentRgb, 0.06)} 46%, transparent 76%)`;

  return {
    displayText,
    fontSizePx: getFontSize(displayText),
    scale,
    inkColor: brand.textColor,
    inkMask,
    inkOpacity,
    crestColor: isLightTheme ? "#ffffff" : rgba(whiteRgb, 0.98),
    crestEdge: isLightTheme ? rgba(textRgb, 0.28) : rgba(whiteRgb, 0.4),
    glowInner: isLightTheme ? rgba(whiteRgb, 0.95) : rgba(whiteRgb, 0.75),
    glowOuter: isLightTheme ? rgba(whiteRgb, 0.78) : rgba(accentRgb, 0.42),
    crestMask,
    crestOpacity,
    bloomColor: isLightTheme ? rgba(whiteRgb, 0.96) : rgba(whiteRgb, 0.72),
    bloomOpacity,
    studioGradient,
    washGradient,
    washOpacity,
    washShiftPercent,
  };
}
