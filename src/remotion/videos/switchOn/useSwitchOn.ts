import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SWITCH_ON_DURATION = 56;

const CURSOR_ENTER_START = 8;
const CURSOR_ENTER_FADE_END = 13;
const CURSOR_ARRIVE_FRAME = 24;
const PRESS_START_FRAME = 25;
const TOGGLE_FLIP_FRAME = 27;
const PRESS_END_FRAME = 30;
const CURSOR_SETTLE_START = 30;
const CURSOR_SETTLE_END = 47;

export function useSwitchOn() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const approachProgress = interpolate(
    frame,
    [CURSOR_ENTER_START, CURSOR_ARRIVE_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const settleProgress = interpolate(
    frame,
    [CURSOR_SETTLE_START, CURSOR_SETTLE_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const tailDrift = interpolate(frame, [CURSOR_SETTLE_END, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const pressOffsetY = interpolate(
    frame,
    [PRESS_START_FRAME, TOGGLE_FLIP_FRAME, PRESS_END_FRAME],
    [0, 5, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const cursorOpacity = interpolate(
    frame,
    [CURSOR_ENTER_START, CURSOR_ENTER_FADE_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  const cursorX =
    frame < CURSOR_SETTLE_START
      ? interpolate(approachProgress, [0, 1], [6, 56])
      : interpolate(settleProgress, [0, 1], [56, 134]) + tailDrift * 6;

  const cursorY =
    frame < CURSOR_SETTLE_START
      ? interpolate(approachProgress, [0, 1], [198, 72]) + pressOffsetY
      : interpolate(settleProgress, [0, 1], [72, 126]) + tailDrift * 4;

  const cursorRotate =
    frame < CURSOR_SETTLE_START
      ? interpolate(approachProgress, [0, 1], [-10, -2])
      : interpolate(settleProgress, [0, 1], [-2, 6]);

  const approachScale = interpolate(approachProgress, [0, 1], [0.94, 1.04]);
  const pressScale = interpolate(
    frame,
    [PRESS_START_FRAME, TOGGLE_FLIP_FRAME, PRESS_END_FRAME],
    [1, 0.87, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );
  const settleScale = interpolate(settleProgress, [0, 1], [1.04, 1]);
  const cursorScale =
    frame < CURSOR_SETTLE_START ? approachScale * pressScale : settleScale;

  const rawToggle = spring({
    frame: Math.max(0, frame - TOGGLE_FLIP_FRAME),
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.72 },
  });
  const toggleProgress =
    frame < TOGGLE_FLIP_FRAME ? 0 : Math.min(1.05, Math.max(0, rawToggle));
  const fillProgress = Math.max(0, Math.min(1, toggleProgress));

  const stretchPulse = interpolate(
    frame,
    [
      TOGGLE_FLIP_FRAME,
      TOGGLE_FLIP_FRAME + 3,
      TOGGLE_FLIP_FRAME + 7,
      TOGGLE_FLIP_FRAME + 12,
    ],
    [0, 1, 0.25, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );
  const knobStretchX = 1 + stretchPulse * 0.16;

  const pillScale = interpolate(
    frame,
    [
      PRESS_START_FRAME,
      TOGGLE_FLIP_FRAME,
      TOGGLE_FLIP_FRAME + 4,
      TOGGLE_FLIP_FRAME + 10,
    ],
    [1, 0.955, 1.022, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const glowReveal = interpolate(
    frame,
    [TOGGLE_FLIP_FRAME - 1, TOGGLE_FLIP_FRAME + 6],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const glowEase = interpolate(
    frame,
    [TOGGLE_FLIP_FRAME + 6, 52],
    [1, 0.68],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );
  const glowOpacity = glowReveal * glowEase * 0.54;
  const glowScale = interpolate(
    frame,
    [TOGGLE_FLIP_FRAME - 1, TOGGLE_FLIP_FRAME + 9, 52],
    [0.86, 1.12, 1.02],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return {
    cursorX,
    cursorY,
    cursorScale,
    cursorRotate,
    cursorOpacity,
    toggleProgress,
    fillProgress,
    knobStretchX,
    pillScale,
    glowOpacity,
    glowScale,
  };
}
