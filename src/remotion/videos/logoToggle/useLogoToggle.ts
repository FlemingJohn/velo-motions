import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LOGO_TOGGLE_DURATION = 103;

const ENTER_END_FRAME = 9;
const TOGGLE_START_FRAME = 26;
const EXIT_CONTENT_START = 78;
const EXIT_CONTENT_END = 85;
const EXIT_FOLD_START = 79;
const EXIT_FOLD_END = 91;
const EXIT_SHRINK_START = 88;
const EXIT_SHRINK_END = 98;

export function useLogoToggle(label: string) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(frame, [0, ENTER_END_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const enterScale = interpolate(enterProgress, [0, 1], [0.93, 1]);
  const enterOpacity = interpolate(frame, [0, 6], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const enterOffsetY = interpolate(enterProgress, [0, 1], [16, 0]);
  const enterBlur = interpolate(enterProgress, [0, 0.7, 1], [4.5, 0.8, 0]);

  const rawToggle = spring({
    frame: Math.max(0, frame - TOGGLE_START_FRAME),
    fps,
    config: { damping: 16, stiffness: 280, mass: 0.72 },
  });
  const toggleProgress = frame < TOGGLE_START_FRAME ? 0 : Math.min(1.04, Math.max(0, rawToggle));

  const knobVelocity = interpolate(
    frame,
    [TOGGLE_START_FRAME, TOGGLE_START_FRAME + 3, TOGGLE_START_FRAME + 7, TOGGLE_START_FRAME + 12],
    [0, 1, 0.25, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );
  const knobStretchX = 1 + knobVelocity * 0.16;
  const knobScale = interpolate(
    frame,
    [TOGGLE_START_FRAME - 1, TOGGLE_START_FRAME + 2, TOGGLE_START_FRAME + 8],
    [1, 0.94, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const clickPulse = interpolate(
    frame,
    [TOGGLE_START_FRAME - 1, TOGGLE_START_FRAME + 2.5, TOGGLE_START_FRAME + 6, TOGGLE_START_FRAME + 12],
    [1, 0.985, 1.016, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const logoPop = interpolate(
    frame,
    [TOGGLE_START_FRAME + 2, TOGGLE_START_FRAME + 6, TOGGLE_START_FRAME + 13],
    [1, 1.06, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const glowProgress = interpolate(
    frame,
    [TOGGLE_START_FRAME + 2, TOGGLE_START_FRAME + 16],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const glowOpacity = interpolate(glowProgress, [0, 0.25, 1], [0, 0.42, 0]);
  const glowScale = interpolate(glowProgress, [0, 1], [0.92, 1.32]);

  const contentExit = interpolate(
    frame,
    [EXIT_CONTENT_START, EXIT_CONTENT_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const foldProgress = interpolate(
    frame,
    [EXIT_FOLD_START, EXIT_FOLD_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const shrinkProgress = interpolate(
    frame,
    [EXIT_SHRINK_START, EXIT_SHRINK_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const estimatedLabelWidth = Math.max(120, label.trim().length * 33);
  const fullContentWidth = estimatedLabelWidth + 118 + 38 + 28;
  const contentMaxWidth = fullContentWidth * (1 - foldProgress);
  const contentGap = interpolate(foldProgress, [0, 1], [30, 0]);
  const contentOpacity = 1 - contentExit;
  const contentOffsetX = interpolate(contentExit, [0, 1], [0, -14]);
  const contentBlur = interpolate(contentExit, [0, 1], [0, 3.5]);

  const cardPaddingX = interpolate(foldProgress, [0, 1], [40, 33]);
  const cardRadius = interpolate(foldProgress, [0, 1], [36, 40]);

  const exitScale = interpolate(shrinkProgress, [0, 1], [1, 0.36]);
  const exitOpacity = interpolate(shrinkProgress, [0, 0.35, 1], [1, 0.85, 0]);
  const exitBlur = interpolate(shrinkProgress, [0, 1], [0, 8.5]);
  const logoExitOpacity = interpolate(shrinkProgress, [0, 0.6, 1], [1, 0.55, 0]);

  return {
    cardScale: enterScale * clickPulse * exitScale,
    cardOpacity: enterOpacity * exitOpacity,
    cardOffsetY: enterOffsetY,
    cardBlur: Math.max(enterBlur, exitBlur),
    cardPaddingX,
    cardRadius,
    contentMaxWidth,
    contentGap,
    contentOpacity,
    contentOffsetX,
    contentBlur,
    logoScale: logoPop,
    logoOpacity: logoExitOpacity,
    toggleProgress,
    knobStretchX,
    knobScale,
    glowOpacity,
    glowScale,
  };
}
