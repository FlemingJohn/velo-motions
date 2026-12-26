import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface LineRevealState {
  opacity: number;
  offsetY: number;
}

export function useNotificationPop() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconEntryOpacity = interpolate(frame, [0, 6], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const iconEntryBlur = interpolate(frame, [0, 8], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const iconEntryScale = interpolate(frame, [0, 10], [0.9, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const badgeExitProgress = interpolate(frame, [41, 46], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeScale =
    interpolate(badgeSpring, [0, 1], [0.35, 1]) *
    interpolate(badgeExitProgress, [0, 1], [1, 0.55]);
  const badgeOpacity =
    interpolate(frame, [0, 5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * interpolate(badgeExitProgress, [0, 1], [1, 0]);

  const iconNudgeOffsetX = interpolate(frame, [30, 46], [0, -275], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showIconStage = frame < 46;

  const expandProgress = interpolate(frame, [46, 54], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bannerWidth = interpolate(expandProgress, [0, 1], [256, 1120]);
  const bannerHeight = interpolate(expandProgress, [0, 1], [256, 296]);
  const bannerRadius = interpolate(expandProgress, [0, 1], [60, 56]);
  const bannerPaddingLeft = interpolate(expandProgress, [0, 1], [34, 52]);
  const bannerCenterOffsetX = interpolate(expandProgress, [0, 1], [-275, 0]);
  const innerTileBgOpacity = interpolate(expandProgress, [0, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerOpacity = interpolate(frame, [50, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerOffsetY = interpolate(frame, [50, 56], [8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buildLineState = (startFrame: number): LineRevealState => ({
    opacity: interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    offsetY: interpolate(frame, [startFrame, startFrame + 6], [8, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  });

  const lineStates: [
    LineRevealState,
    LineRevealState,
    LineRevealState,
    LineRevealState,
  ] = [
    buildLineState(56),
    buildLineState(62),
    buildLineState(68),
    buildLineState(74),
  ];

  const exitProgress = interpolate(frame, [122, 135], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOffsetX = interpolate(exitProgress, [0, 1], [0, -110]);
  const exitBlur = interpolate(exitProgress, [0, 1], [0, 16]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  return {
    showIconStage,
    iconEntryOpacity,
    iconEntryBlur,
    iconEntryScale,
    iconNudgeOffsetX,
    badgeScale,
    badgeOpacity,
    bannerWidth,
    bannerHeight,
    bannerRadius,
    bannerPaddingLeft,
    bannerCenterOffsetX,
    innerTileBgOpacity,
    headerOpacity,
    headerOffsetY,
    lineStates,
    exitOffsetX,
    exitBlur,
    exitOpacity,
  };
}
