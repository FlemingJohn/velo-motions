import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { WallPanelMotion } from "./TriptychWall.interface";

export const TRIPTYCH_WALL_DURATION = 105;

const DEFAULT_LABELS = ["Design", "Code", "Export"];

const COLUMN_CONFIGS = [
  {
    index: 0,
    initialHeight: 690,
    initialOffsetX: -34,
    initialOffsetY: 28,
    initialMutedTint: 0.96,
    labelStartFrame: 22,
    masonryTargetY: -164,
  },
  {
    index: 1,
    initialHeight: 980,
    initialOffsetX: 0,
    initialOffsetY: 16,
    initialMutedTint: 0,
    labelStartFrame: 30,
    masonryTargetY: 148,
  },
  {
    index: 2,
    initialHeight: 690,
    initialOffsetX: 34,
    initialOffsetY: 28,
    initialMutedTint: 0.96,
    labelStartFrame: 38,
    masonryTargetY: -104,
  },
];

const FULL_WIDTH = 616;
const FULL_HEIGHT = 1048;
const FULL_GAP = 20;

const ZOOM_WIDTH = 372;
const ZOOM_HEIGHT = 652;
const MASONRY_GAP = 24;
const TILE_HEIGHT = 368;

function resolveLabels(labels: string[]): string[] {
  const cleaned = labels
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  return [0, 1, 2].map((index) => {
    if (cleaned[index]) {
      return cleaned[index];
    }
    return DEFAULT_LABELS[index];
  });
}

export function useTriptychWall(labels: string[]) {
  const frame = useCurrentFrame();
  const resolvedLabels = resolveLabels(labels);

  const openProgress = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const zoomOutProgress = interpolate(frame, [60, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const splitProgress = interpolate(frame, [69, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const masonryScrollProgress = interpolate(frame, [70, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const contentExitProgress = interpolate(frame, [56, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const columnWidthPx = interpolate(
    zoomOutProgress,
    [0, 1],
    [FULL_WIDTH, ZOOM_WIDTH]
  );

  const columnGapPx = interpolate(
    zoomOutProgress,
    [0, 1],
    [FULL_GAP, MASONRY_GAP]
  );

  const baseRadiusPx = interpolate(zoomOutProgress, [0, 1], [12, 18]);
  const tileRadiusPx = baseRadiusPx + interpolate(splitProgress, [0, 1], [0, 2]);

  const innerTargetPx = TILE_HEIGHT + MASONRY_GAP;
  const outerTargetPx = innerTargetPx * 2;
  const innerTileOffsetPx = splitProgress * innerTargetPx;
  const outerTileOffsetPx = splitProgress * outerTargetPx;

  const extraTileOpacity = interpolate(splitProgress, [0.04, 0.24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panels: WallPanelMotion[] = COLUMN_CONFIGS.map((config) => {
    const settledHeight = interpolate(
      openProgress,
      [0, 1],
      [config.initialHeight, FULL_HEIGHT]
    );
    const zoomedHeight = interpolate(
      zoomOutProgress,
      [0, 1],
      [settledHeight, ZOOM_HEIGHT]
    );
    const heroHeightPx = interpolate(
      splitProgress,
      [0, 1],
      [zoomedHeight, TILE_HEIGHT]
    );

    const columnOffsetXPx = interpolate(
      openProgress,
      [0, 1],
      [config.initialOffsetX, 0]
    );

    const openOffsetYPx = interpolate(
      openProgress,
      [0, 1],
      [config.initialOffsetY, 0]
    );
    const masonryOffsetYPx = masonryScrollProgress * config.masonryTargetY;
    const columnOffsetYPx = openOffsetYPx + masonryOffsetYPx;

    const mutedTintOpacity = interpolate(
      openProgress,
      [0, 0.9],
      [config.initialMutedTint, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const revealProgress = interpolate(
      frame,
      [config.labelStartFrame, config.labelStartFrame + 14],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );

    const accentProgress = interpolate(
      frame,
      [config.labelStartFrame - 2, config.labelStartFrame + 11],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );

    const contentOpacity =
      interpolate(revealProgress, [0, 0.65], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }) *
      (1 - contentExitProgress);

    const contentOffsetYPx = interpolate(contentExitProgress, [0, 1], [0, 10]);
    const labelOffsetYPx = interpolate(revealProgress, [0, 1], [22, 0]);
    const iconOpacity = interpolate(accentProgress, [0, 1], [0, 0.78]);
    const stripeScaleX = accentProgress;

    return {
      index: config.index,
      label: resolvedLabels[config.index],
      columnWidthPx,
      columnOffsetXPx,
      columnOffsetYPx,
      heroHeightPx,
      extraTileHeightPx: TILE_HEIGHT,
      tileRadiusPx,
      innerTileOffsetPx,
      outerTileOffsetPx,
      extraTileOpacity,
      mutedTintOpacity,
      contentOpacity,
      contentOffsetYPx,
      labelOffsetYPx,
      iconOpacity,
      stripeScaleX,
    };
  });

  return {
    columnGapPx,
    panels,
  };
}
