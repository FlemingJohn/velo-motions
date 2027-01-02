import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { AppTileIcon } from "./components/appTile/AppTile.interface";

export const APP_STACK_FLY_IN_DURATION = 71;

const BASE_FONT_SIZE_PX = 96;
const MIN_FONT_SIZE_PX = 48;
const MAX_WIDE_TEXT_WIDTH_PX = 1040;
const MACRO_SCALE = 2.85;
const MACRO_CARET_OFFSET_X = 110;
const WIDE_OFFSET_X = -105;

const TYPE_START_FRAME = 0;
const TYPE_END_FRAME = 44;

const ZOOM_START_FRAME = 18;
const ZOOM_END_FRAME = 36;

const BLINK_OFF_START = 44;
const BLINK_OFF_END = 56;

export interface TileMotionState {
  id: string;
  icon: AppTileIcon;
  x: number;
  y: number;
  rotateDeg: number;
  scale: number;
  opacity: number;
}

interface TilePathConfig {
  id: string;
  icon: AppTileIcon;
  startFrame: number;
  endFrame: number;
  startX: number;
  startY: number;
  controlX: number;
  controlY: number;
  endX: number;
  endY: number;
  startRotateDeg: number;
  startScale: number;
}

const TILE_PATHS: readonly TilePathConfig[] = [
  {
    id: "mail",
    icon: "mail",
    startFrame: 20,
    endFrame: 62,
    startX: 1340,
    startY: -180,
    controlX: 1440,
    controlY: 120,
    endX: 1615,
    endY: 290,
    startRotateDeg: -8,
    startScale: 0.92,
  },
  {
    id: "chat",
    icon: "chat",
    startFrame: 22,
    endFrame: 65,
    startX: 1620,
    startY: -220,
    controlX: 1760,
    controlY: 240,
    endX: 1695,
    endY: 540,
    startRotateDeg: 5,
    startScale: 0.92,
  },
  {
    id: "calendar",
    icon: "calendar",
    startFrame: 24,
    endFrame: 68,
    startX: 1940,
    startY: -60,
    controlX: 1820,
    controlY: 520,
    endX: 1570,
    endY: 790,
    startRotateDeg: 8,
    startScale: 0.92,
  },
];

function estimateCharEm(char: string): number {
  if (char === " ") {
    return 0.26;
  }
  if (char === "i" || char === "l" || char === "j" || char === "I" || char === "!" || char === "." || char === "," || char === ":" || char === ";" || char === "'") {
    return 0.25;
  }
  if (char === "f" || char === "r" || char === "t") {
    return 0.34;
  }
  if (char === "m" || char === "w") {
    return 0.84;
  }
  if (char === "M" || char === "W") {
    return 0.92;
  }
  if (char === "s" || char === "c" || char === "z" || char === "k" || char === "v" || char === "x" || char === "y") {
    return 0.5;
  }
  if (char >= "A" && char <= "Z") {
    return 0.64;
  }
  return 0.55;
}

function estimateTextEm(value: string): number {
  let total = 0;
  for (let index = 0; index < value.length; index += 1) {
    total += estimateCharEm(value[index]);
  }
  return total;
}

function computeFontSizePx(fullText: string): number {
  const totalEm = estimateTextEm(fullText);
  if (totalEm <= 0) {
    return BASE_FONT_SIZE_PX;
  }
  const fitted = Math.floor(MAX_WIDE_TEXT_WIDTH_PX / totalEm);
  return Math.max(MIN_FONT_SIZE_PX, Math.min(BASE_FONT_SIZE_PX, fitted));
}

function quadBezier(p0: number, p1: number, p2: number, t: number): number {
  const inv = 1 - t;
  return inv * inv * p0 + 2 * inv * t * p1 + t * t * p2;
}

function computeTileMotion(config: TilePathConfig, frame: number): TileMotionState {
  const t = interpolate(
    frame,
    [config.startFrame, config.endFrame],
    [0, 1],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = interpolate(
    frame,
    [config.startFrame - 2, config.startFrame + 6],
    [0, 1],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return {
    id: config.id,
    icon: config.icon,
    x: quadBezier(config.startX, config.controlX, config.endX, t),
    y: quadBezier(config.startY, config.controlY, config.endY, t),
    rotateDeg: config.startRotateDeg * (1 - t),
    scale: config.startScale + (1 - config.startScale) * t,
    opacity,
  };
}

export function useAppStackFlyIn(text: string) {
  const frame = useCurrentFrame();
  const fullText = text.trim();
  const totalChars = fullText.length;
  const fontSizePx = computeFontSizePx(fullText);
  const initialChars = Math.min(2, totalChars);

  const typeProgress = interpolate(
    frame,
    [TYPE_START_FRAME, TYPE_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const visibleCount =
    totalChars === 0
      ? 0
      : Math.min(
          totalChars,
          Math.max(
            initialChars,
            Math.round(initialChars + (totalChars - initialChars) * typeProgress)
          )
        );

  const visibleText = fullText.slice(0, visibleCount);
  const remainingText = fullText.slice(visibleCount);

  const totalWidthPx = estimateTextEm(fullText) * fontSizePx;
  const visibleWidthPx = estimateTextEm(visibleText) * fontSizePx;
  const caretLocalX = -totalWidthPx / 2 + visibleWidthPx;

  const zoomOutProgress = interpolate(
    frame,
    [ZOOM_START_FRAME, ZOOM_END_FRAME],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const cameraScale = MACRO_SCALE + (1 - MACRO_SCALE) * zoomOutProgress;
  const macroCameraX = MACRO_CARET_OFFSET_X - caretLocalX * MACRO_SCALE;
  const cameraX = macroCameraX + (WIDE_OFFSET_X - macroCameraX) * zoomOutProgress;

  const caretOpacity =
    frame >= BLINK_OFF_START && frame <= BLINK_OFF_END ? 0 : 1;

  const tiles = TILE_PATHS.map((config) => computeTileMotion(config, frame));

  return {
    visibleText,
    remainingText,
    fontSizePx,
    cameraScale,
    cameraX,
    caretOpacity,
    tiles,
  };
}
