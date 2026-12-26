import { Easing, interpolate, useCurrentFrame } from "remotion";

export function useFullStop() {
  const frame = useCurrentFrame();

  const showBar = frame < 52;
  const showLaunchDot = frame < 52;
  const showRevealScene = frame >= 52;

  const launchProgress = interpolate(frame, [41, 51], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.35, 0, 0.72, 1),
  });

  const cutoutOpacity = interpolate(frame, [42, 47], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const launchDotWidth = interpolate(launchProgress, [0, 1], [214, 106]);
  const launchDotHeight = interpolate(launchProgress, [0, 1], [214, 316]);
  const launchDotX = 1096;
  const launchDotY = interpolate(launchProgress, [0, 1], [540, 352]);

  const settleProgress = interpolate(frame, [52, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const settleDotOffsetX = interpolate(settleProgress, [0, 1], [-108, 0]);
  const settleDotOffsetY = interpolate(settleProgress, [0, 1], [118, 0]);
  const settleDotWidth = interpolate(settleProgress, [0, 1], [26, 12]);
  const settleDotHeight = interpolate(settleProgress, [0, 1], [64, 12]);
  const settleDotBlur = interpolate(settleProgress, [0, 1], [2.2, 0]);
  const settleDotOpacity = interpolate(frame, [52, 60, 64, 66], [0.78, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showSettleDot = frame >= 52 && frame < 66;

  const periodOpacity = interpolate(frame, [64, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sharpStart = interpolate(frame, [67, 84], [-32, 108], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const sharpEnd = sharpStart + 26;

  const blurStart = interpolate(frame, [65, 81], [-34, 112], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const blurEnd = blurStart + 30;
  const blurOpacity = interpolate(frame, [65, 68, 81, 86], [0, 0.72, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    showBar,
    showLaunchDot,
    showRevealScene,
    cutoutOpacity,
    launchDotWidth,
    launchDotHeight,
    launchDotX,
    launchDotY,
    showSettleDot,
    settleDotWidth,
    settleDotHeight,
    settleDotOffsetX,
    settleDotOffsetY,
    settleDotBlur,
    settleDotOpacity,
    periodOpacity,
    sharpStart,
    sharpEnd,
    blurStart,
    blurEnd,
    blurOpacity,
  };
}
