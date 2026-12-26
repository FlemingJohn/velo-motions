import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { WheelItemState } from "./components/wheelColumn/WheelColumn.interface";

export const WORD_WHEEL_DURATION = 89;

const SPIN_START_FRAME = 0;
const SPIN_END_FRAME = 46;
const SPIN_DISTANCE = 9;
const ROW_PITCH = 100;
const ACTIVE_GAP_EXTRA = 14;
const INACTIVE_OFFSET_X = 42;
const INACTIVE_SCALE = 0.8;
const VISIBLE_RADIUS = 6;
const CYCLE_ANCHOR = 100;
const EXIT_START_FRAME = 79;
const EXIT_END_FRAME = 88;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getSpinProgress(frame: number): number {
  const linear = interpolate(frame, [SPIN_START_FRAME, SPIN_END_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return 1 - Math.pow(1 - linear, 2.08);
}

function getWheelPosition(frame: number, targetVirtualIndex: number): number {
  const progress = getSpinProgress(frame);
  return targetVirtualIndex - SPIN_DISTANCE * (1 - progress);
}

function getNormalizedWords(words: string[]): string[] {
  const cleaned = words.map((word) => word.trim()).filter(Boolean);
  if (cleaned.length > 0) {
    return cleaned;
  }
  return ["Word"];
}

export function useWordWheel(words: string[], selectedIndex?: number) {
  const frame = useCurrentFrame();
  const safeWords = getNormalizedWords(words);
  const wordCount = safeWords.length;

  const fallbackIndex = wordCount - 1;
  const resolvedSelectedIndex = clamp(
    selectedIndex ?? fallbackIndex,
    0,
    wordCount - 1
  );
  const targetVirtualIndex = resolvedSelectedIndex + wordCount * CYCLE_ANCHOR;

  const wheelPosition = getWheelPosition(frame, targetVirtualIndex);
  const previousWheelPosition = getWheelPosition(
    Math.max(0, frame - 1),
    targetVirtualIndex
  );
  const spinVelocity = Math.abs(wheelPosition - previousWheelPosition);
  const motionBlur = Math.min(6.5, spinVelocity * 10.5);
  const stretchY = 1 + Math.min(0.08, spinVelocity * 0.14);

  const prefixBlur = interpolate(frame, [0, 3], [1.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const exitDriftX = interpolate(frame, [EXIT_START_FRAME, EXIT_END_FRAME], [0, -56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const exitBlur = interpolate(frame, [EXIT_START_FRAME, EXIT_END_FRAME], [0, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const stageOpacity = interpolate(frame, [EXIT_START_FRAME, EXIT_END_FRAME], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const baseSlot = Math.floor(wheelPosition);
  const items: WheelItemState[] = [];

  for (let offset = -VISIBLE_RADIUS; offset <= VISIBLE_RADIUS; offset += 1) {
    const slotIndex = baseSlot + offset;
    const distance = slotIndex - wheelPosition;
    const absDistance = Math.abs(distance);

    const rawFocus = clamp(1 - absDistance / 0.85, 0, 1);
    const focus = rawFocus * rawFocus * (3 - 2 * rawFocus);

    const gapPush =
      Math.tanh(distance * 3.2) *
      ACTIVE_GAP_EXTRA *
      (1 - Math.exp(-absDistance * 2.4));
    const offsetY = distance * ROW_PITCH + gapPush;
    const offsetX = (1 - focus) * INACTIVE_OFFSET_X;
    const scale = INACTIVE_SCALE + (1 - INACTIVE_SCALE) * focus;

    const opacity = interpolate(
      absDistance,
      [0, 0.55, 1, 2, 3, 4, 5.2],
      [1, 0.68, 0.5, 0.29, 0.17, 0.09, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const edgeBlur = Math.max(0, absDistance - 2.4) * 0.45;
    const itemBlur = motionBlur + edgeBlur + exitBlur;
    const wordIndex = ((slotIndex % wordCount) + wordCount) % wordCount;

    items.push({
      slotKey: slotIndex,
      text: safeWords[wordIndex],
      offsetX,
      offsetY,
      scale,
      stretchY,
      opacity,
      blurPx: itemBlur,
    });
  }

  return {
    items,
    prefixBlur: prefixBlur + exitBlur,
    exitDriftX,
    stageOpacity,
  };
}
