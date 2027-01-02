import { Easing, interpolate, useCurrentFrame } from "remotion";

export const LOADING_DOTS_DURATION = 152;

const DOT_COUNT = 3;
const CYCLE_FRAMES = 44;
const PHASE_OFFSET = 0.22;
const ACTIVE_WINDOW = 0.56;
const STAGGER_STEP = 0.13;
const MAX_LIFT_PX = 40;
const MAX_SCALE_DELTA = 0.12;
const SETTLE_START_Y = -96;
const SETTLE_END_FRAME = 38;
const FLOAT_AMPLITUDE_PX = 8;

export interface PulseDotMotion {
  id: number;
  offsetY: number;
  scale: number;
  colorMix: number;
}

function getWavePulse(cyclePosition: number, dotIndex: number): number {
  const shifted = (cyclePosition - dotIndex * STAGGER_STEP + 1) % 1;
  if (shifted >= ACTIVE_WINDOW) {
    return 0;
  }
  const progress = shifted / ACTIVE_WINDOW;
  const sineValue = Math.sin(progress * Math.PI);
  return Math.pow(Math.max(0, sineValue), 1.35);
}

export function useLoadingDots() {
  const frame = useCurrentFrame();
  const cyclePosition = (frame / CYCLE_FRAMES + PHASE_OFFSET) % 1;

  const settleY = interpolate(
    frame,
    [0, SETTLE_END_FRAME],
    [SETTLE_START_Y, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const floatY =
    Math.sin((frame / LOADING_DOTS_DURATION) * Math.PI * 2) * FLOAT_AMPLITUDE_PX;

  const rowOffsetY = settleY + floatY;

  const dots: PulseDotMotion[] = [];
  for (let index = 0; index < DOT_COUNT; index += 1) {
    const pulse = getWavePulse(cyclePosition, index);
    dots.push({
      id: index,
      offsetY: -pulse * MAX_LIFT_PX,
      scale: 1 + pulse * MAX_SCALE_DELTA,
      colorMix: pulse,
    });
  }

  const labelOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const labelOffsetY = interpolate(frame, [10, 28], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return {
    dots,
    rowOffsetY,
    labelOpacity,
    labelOffsetY,
  };
}
