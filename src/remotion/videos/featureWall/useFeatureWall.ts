import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { WallPillState, WallRowState } from "./FeatureWall.interface";

export const FEATURE_WALL_DURATION = 105;

const ROW_CONFIGS = [
  { key: "row-0", count: 6, startOffset: 0, driftStart: -150, driftEnd: 30, isMuted: true },
  { key: "row-1", count: 6, startOffset: 3, driftStart: -110, driftEnd: 55, isMuted: false },
  { key: "row-3", count: 6, startOffset: 7, driftStart: -145, driftEnd: 45, isMuted: false },
  { key: "row-4", count: 6, startOffset: 10, driftStart: -95, driftEnd: 75, isMuted: true },
];

function getLabel(features: string[], fallback: string, index: number): string {
  if (features.length === 0) {
    return fallback;
  }
  return features[index % features.length];
}

function getTypedText(
  label: string,
  frame: number,
  seed: number
): string {
  const initialChars = Math.min(label.length, Math.max(1, Math.round(label.length * 0.32)));
  const startFrame = -(seed % 5) * 1.5;
  const endFrame = 28 + (seed % 4) * 4;
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const charCount = Math.round(
    initialChars + (label.length - initialChars) * progress
  );
  return label.slice(0, Math.min(label.length, Math.max(1, charCount)));
}

export function useFeatureWall(features: string[], fallbackLabel: string) {
  const frame = useCurrentFrame();
  const normalizedFeatures = features.filter((item) => item.trim().length > 0);

  const zoomProgress = interpolate(frame, [0, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const endFocusProgress = interpolate(frame, [84, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const wallScale =
    interpolate(zoomProgress, [0, 1], [1.62, 1]) -
    interpolate(endFocusProgress, [0, 1], [0, 0.04]);

  const wallBlurPx = interpolate(endFocusProgress, [0, 1], [0, 4.5]);
  const wallOpacity = interpolate(endFocusProgress, [0, 1], [1, 0.78]);

  const logoBaseScale = interpolate(zoomProgress, [0, 1], [1.32, 1.44]);
  const logoPushScale = interpolate(endFocusProgress, [0, 1], [0, 0.72]);
  const logoScale = logoBaseScale + logoPushScale;

  const driftProgress = interpolate(frame, [0, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buildRow = (config: (typeof ROW_CONFIGS)[number], rowSeed: number): WallRowState => {
    const pills: WallPillState[] = [];
    for (let i = 0; i < config.count; i++) {
      const label = getLabel(normalizedFeatures, fallbackLabel, config.startOffset + i);
      pills.push({
        key: `${config.key}-${i}`,
        visibleText: getTypedText(label, frame, rowSeed * 7 + i * 3),
      });
    }

    return {
      key: config.key,
      offsetX: interpolate(driftProgress, [0, 1], [config.driftStart, config.driftEnd]),
      isMuted: config.isMuted,
      pills,
    };
  };

  const topRows = [buildRow(ROW_CONFIGS[0], 1), buildRow(ROW_CONFIGS[1], 2)];
  const bottomRows = [buildRow(ROW_CONFIGS[2], 3), buildRow(ROW_CONFIGS[3], 4)];

  const centerLeftPills: WallPillState[] = [0, 1, 2].map((index) => {
    const label = getLabel(normalizedFeatures, fallbackLabel, 2 + index);
    return {
      key: `center-left-${index}`,
      visibleText: getTypedText(label, frame, 19 + index * 5),
    };
  });

  const centerRightPills: WallPillState[] = [0, 1, 2].map((index) => {
    const label = getLabel(normalizedFeatures, fallbackLabel, 5 + index);
    return {
      key: `center-right-${index}`,
      visibleText: getTypedText(label, frame, 29 + index * 5),
    };
  });

  return {
    wallScale,
    wallBlurPx,
    wallOpacity,
    logoScale,
    topRows,
    bottomRows,
    centerLeftPills,
    centerRightPills,
  };
}
