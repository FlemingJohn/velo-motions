import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  HeadlineWordState,
  LabelItemState,
  LabelTone,
} from "./VerticalLabelPopIn.interface";

export const VERTICAL_LABEL_POP_IN_DURATION = 99;

const PILL_FULL_HEIGHT = 108;
const PILL_GAP = 16;
const STACK_GAP_OPEN = 36;
const TONES: LabelTone[] = ["light", "accent", "primary"];

function getEnterOrder(count: number): number[] {
  if (count === 3) {
    return [0, 2, 1];
  }
  return Array.from({ length: count }, (_, index) => index);
}

function getExitOrder(count: number): number[] {
  if (count === 3) {
    return [1, 2, 0];
  }
  return Array.from({ length: count }, (_, index) => count - 1 - index);
}

export function useVerticalLabelPopIn(headline: string, labels: string[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rawWords = headline.trim().split(/\s+/).filter(Boolean);
  const wordStep = Math.min(7.5, Math.max(4, 20 / Math.max(1, rawWords.length)));

  const words: HeadlineWordState[] = rawWords.map((text, index) => {
    const start = 1 + index * wordStep;
    const progress = interpolate(frame, [start, start + 5.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const opacity = interpolate(frame, [start - 0.5, start + 3.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const inkProgress = interpolate(
      frame,
      [start, start + wordStep + 3],
      [0.64, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      }
    );

    const offsetY = interpolate(progress, [0, 1], [12, 0]);
    const scale = interpolate(progress, [0, 1], [0.95, 1]);
    const blur = interpolate(progress, [0, 0.7, 1], [3.5, 0.5, 0]);

    return {
      text,
      opacity,
      inkProgress,
      offsetY,
      scale,
      blur,
    };
  });

  const safeLabels = labels.map((item) => item.trim()).filter(Boolean).slice(0, 3);
  const enterOrder = getEnterOrder(safeLabels.length);
  const exitOrder = getExitOrder(safeLabels.length);

  const enterFrames = [27, 33, 41];
  const exitFrames = [74, 79, 84];

  const labelItems: LabelItemState[] = safeLabels.map((text, index) => {
    const enterRank = enterOrder.indexOf(index);
    const exitRank = exitOrder.indexOf(index);

    const enterStart = enterFrames[enterRank] ?? 27 + enterRank * 6;
    const exitStart = exitFrames[exitRank] ?? 74 + exitRank * 5;

    const rawEnter = spring({
      frame: Math.max(0, frame - enterStart),
      fps,
      config: { damping: 16, stiffness: 250, mass: 0.72 },
    });
    const enterAmount = frame < enterStart ? 0 : Math.min(1.04, Math.max(0, rawEnter));
    const clampedEnter = Math.min(1, enterAmount);

    const exitProgress = interpolate(frame, [exitStart, exitStart + 7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    });

    const openFactor = clampedEnter * (1 - exitProgress);
    const height = PILL_FULL_HEIGHT * openFactor;

    const gapTop = index === 0 ? 0 : PILL_GAP * openFactor;

    const scale =
      interpolate(enterAmount, [0, 1], [0.76, 1]) *
      interpolate(exitProgress, [0, 1], [1, 0.8]);

    const enterOpacity = interpolate(frame, [enterStart, enterStart + 3.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const exitOpacity = interpolate(exitProgress, [0, 0.75, 1], [1, 0.35, 0]);
    const opacity = enterOpacity * exitOpacity;

    const enterBlur = interpolate(clampedEnter, [0, 0.65, 1], [4.5, 0.8, 0]);
    const exitBlur = interpolate(exitProgress, [0, 1], [0, 4.5]);

    const offsetY =
      interpolate(clampedEnter, [0, 1], [index === 0 ? 10 : -8, 0]) +
      interpolate(exitProgress, [0, 1], [0, index === 2 ? -10 : 6]);

    return {
      text,
      tone: TONES[index] ?? "primary",
      height,
      gapTop,
      scale,
      opacity,
      blur: Math.max(enterBlur, exitBlur),
      offsetY,
    };
  });

  const firstEnter = enterFrames[0];
  const lastExitEnd = exitFrames[Math.max(0, safeLabels.length - 1)] + 7;

  const stackOpen = interpolate(frame, [firstEnter - 1, firstEnter + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stackClose = interpolate(frame, [lastExitEnd - 5, lastExitEnd + 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const stackFactor = stackOpen * (1 - stackClose);
  const maxLabelChars = Math.max(4, ...safeLabels.map((item) => item.length));
  const fullStackWidth = maxLabelChars * 38 + 148;
  const stackMaxWidth = fullStackWidth * stackFactor;
  const stackGap = STACK_GAP_OPEN * stackFactor;

  const stageExit = interpolate(frame, [91, 99], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const stageOffsetY = interpolate(stageExit, [0, 1], [0, -18]);
  const stageOpacity = interpolate(stageExit, [0, 1], [1, 0]);
  const stageBlur = interpolate(stageExit, [0, 1], [0, 5]);

  return {
    words,
    labelItems,
    stackMaxWidth,
    stackGap,
    stageOffsetY,
    stageOpacity,
    stageBlur,
  };
}
