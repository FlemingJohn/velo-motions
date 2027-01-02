import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { SpiralIconKey, SpiralTileState } from "./LogoSpiral.interface";

export const LOGO_SPIRAL_DURATION = 105;

interface TileDefinition {
  iconKey: SpiralIconKey;
  label: string;
  baseAngleDeg: number;
  clearStartFrame: number;
  clearEndFrame: number;
  radialScale: number;
}

const TILE_DEFINITIONS: TileDefinition[] = [
  { iconKey: "spark", label: "Spark", baseAngleDeg: -124, clearStartFrame: 0, clearEndFrame: 18, radialScale: 0.96 },
  { iconKey: "command", label: "Command", baseAngleDeg: -88, clearStartFrame: 2, clearEndFrame: 20, radialScale: 0.93 },
  { iconKey: "layers", label: "Layers", baseAngleDeg: -52, clearStartFrame: 4, clearEndFrame: 22, radialScale: 0.98 },
  { iconKey: "globe", label: "Globe", baseAngleDeg: -16, clearStartFrame: 3, clearEndFrame: 21, radialScale: 1.01 },
  { iconKey: "compass", label: "Compass", baseAngleDeg: 20, clearStartFrame: 5, clearEndFrame: 24, radialScale: 0.99 },
  { iconKey: "bolt", label: "Bolt", baseAngleDeg: 56, clearStartFrame: 1, clearEndFrame: 19, radialScale: 0.92 },
  { iconKey: "shield", label: "Shield", baseAngleDeg: 92, clearStartFrame: 6, clearEndFrame: 24, radialScale: 0.97 },
  { iconKey: "grid", label: "Grid", baseAngleDeg: 128, clearStartFrame: 2, clearEndFrame: 20, radialScale: 1.02 },
  { iconKey: "wave", label: "Wave", baseAngleDeg: 164, clearStartFrame: 10, clearEndFrame: 30, radialScale: 0.95 },
  { iconKey: "cube", label: "Cube", baseAngleDeg: 200, clearStartFrame: 4, clearEndFrame: 23, radialScale: 0.98 },
];

const ELLIPSE_RADIUS_X = 890;
const ELLIPSE_RADIUS_Y = 448;
const ELLIPSE_TILT_DEG = -12;
const ELLIPSE_CENTER_Y = 12;
const ORBIT_DRIFT_DEG = -46;

function mixChannel(from: number, to: number, progress: number) {
  return Math.round(from + (to - from) * progress);
}

function mixRgb(
  from: [number, number, number],
  to: [number, number, number],
  progress: number
) {
  const r = mixChannel(from[0], to[0], progress);
  const g = mixChannel(from[1], to[1], progress);
  const b = mixChannel(from[2], to[2], progress);
  return `rgb(${r}, ${g}, ${b})`;
}

function resolveHeadlineSize(leadWord: string, restText: string) {
  const totalLength = `${leadWord} ${restText}`.trim().length;
  if (totalLength <= 18) {
    return 72;
  }
  if (totalLength <= 26) {
    return 60;
  }
  if (totalLength <= 34) {
    return 50;
  }
  return 42;
}

export function useLogoSpiral(leadWord: string, restText: string) {
  const frame = useCurrentFrame();

  const linearProgress = interpolate(
    frame,
    [0, LOGO_SPIRAL_DURATION - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const smoothDrift = interpolate(
    frame,
    [0, LOGO_SPIRAL_DURATION - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  const driftProgress = linearProgress * 0.65 + smoothDrift * 0.35;
  const tiltRad = (ELLIPSE_TILT_DEG * Math.PI) / 180;
  const cosTilt = Math.cos(tiltRad);
  const sinTilt = Math.sin(tiltRad);

  const headlineSettle = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const headlineOpacity = interpolate(frame, [0, 14], [0.84, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const leadOffsetY = interpolate(headlineSettle, [0, 1], [-18, 0]);
  const restOffsetY = interpolate(headlineSettle, [0, 1], [18, 0]);
  const headlineScale = interpolate(headlineSettle, [0, 1], [0.97, 1]);
  const headlineSize = resolveHeadlineSize(leadWord, restText);

  const tiles: SpiralTileState[] = TILE_DEFINITIONS.map((tile, index) => {
    const angleDeg = tile.baseAngleDeg + ORBIT_DRIFT_DEG * driftProgress;
    const angleRad = (angleDeg * Math.PI) / 180;

    const spiralWave = 1 + Math.sin(angleRad * 2 + 0.65) * 0.045;
    const rawX = Math.cos(angleRad) * ELLIPSE_RADIUS_X * tile.radialScale * spiralWave;
    const rawY = Math.sin(angleRad) * ELLIPSE_RADIUS_Y * tile.radialScale * spiralWave;

    const offsetX = rawX * cosTilt - rawY * sinTilt;
    const offsetY = rawX * sinTilt + rawY * cosTilt + ELLIPSE_CENTER_Y;

    const depth = (Math.sin(angleRad) + 1) / 2;
    const sizePx = 128 + depth * 142;
    const radiusPx = sizePx * 0.24;

    const clarity = interpolate(
      frame,
      [tile.clearStartFrame, tile.clearEndFrame],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );

    const blurPx = interpolate(clarity, [0, 1], [2.6, 0]);
    const surfaceTop = mixRgb([158, 162, 168], [255, 255, 255], clarity);
    const surfaceBottom = mixRgb([122, 126, 132], [244, 246, 249], clarity);
    const borderAlpha = interpolate(clarity, [0, 1], [0.22, 0.075]);
    const borderRed = mixChannel(90, 15, clarity);
    const borderGreen = mixChannel(94, 23, clarity);
    const borderBlue = mixChannel(100, 42, clarity);
    const borderColor = `rgba(${borderRed}, ${borderGreen}, ${borderBlue}, ${borderAlpha.toFixed(3)})`;

    const shadowY = 10 + depth * 18;
    const shadowBlur = 22 + depth * 28;
    const shadowAlpha =
      interpolate(clarity, [0, 1], [0.22, 0.11]) + depth * 0.045;
    const highlightAlpha = interpolate(clarity, [0, 1], [0.28, 0.92]);

    const depthOpacity = 0.78 + depth * 0.22;
    const iconOpacity = interpolate(clarity, [0, 1], [0.16, 0.84]);
    const iconScale = interpolate(clarity, [0, 1], [0.9, 1]);
    const tiltDeg = Math.cos(angleRad) * 2.2 * (1 - depth * 0.35);

    const zIndex = 10 + Math.round(depth * 20) + (depth > 0.52 ? 40 : 0);

    return {
      key: `spiral-tile-${index}`,
      iconKey: tile.iconKey,
      label: tile.label,
      offsetX,
      offsetY,
      sizePx,
      radiusPx,
      opacity: depthOpacity,
      zIndex,
      blurPx,
      surfaceTop,
      surfaceBottom,
      borderColor,
      shadowY,
      shadowBlur,
      shadowAlpha,
      highlightAlpha,
      iconOpacity,
      iconScale,
      tiltDeg,
    };
  });

  return {
    tiles,
    headlineSize,
    headlineOpacity,
    headlineScale,
    leadOffsetY,
    restOffsetY,
  };
}
