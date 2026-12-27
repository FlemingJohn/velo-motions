import { Easing, interpolate, useCurrentFrame } from "remotion";

export const DOCK_LIFT_DURATION = 112;

export function useDockLift() {
  const frame = useCurrentFrame();

  const liftStartProgress = interpolate(frame, [36, 46], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const liftRiseProgress = interpolate(frame, [46, 59], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const collapseProgress = interpolate(frame, [45, 59], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroOffsetY =
    frame < 46
      ? interpolate(liftStartProgress, [0, 1], [0, -56])
      : interpolate(liftRiseProgress, [0, 1], [-56, -182]);

  const heroScale =
    frame < 46
      ? interpolate(liftStartProgress, [0, 1], [1, 1.07])
      : interpolate(liftRiseProgress, [0, 1], [1.07, 1.12]);

  const heroGlowOpacity = interpolate(frame, [36, 54], [0, 0.42], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroShadowStrength = interpolate(frame, [36, 56], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dockOffsetY = interpolate(collapseProgress, [0, 1], [0, 72]);
  const shelfWidth = interpolate(collapseProgress, [0, 1], [1010, 814]);
  const sideShift = interpolate(collapseProgress, [0, 1], [0, 98]);

  const captionOpacity = interpolate(frame, [58, 70], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const captionOffsetY = interpolate(frame, [58, 70], [12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitProgress = interpolate(frame, [99, 112], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOffsetX = interpolate(exitProgress, [0, 1], [0, -92]);
  const exitBlur = interpolate(exitProgress, [0, 1], [0, 14]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  return {
    heroOffsetY,
    heroScale,
    heroGlowOpacity,
    heroShadowStrength,
    dockOffsetY,
    shelfWidth,
    sideShift,
    captionOpacity,
    captionOffsetY,
    exitOffsetX,
    exitBlur,
    exitOpacity,
  };
}
