import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { PopWordState } from "./components/popPhrase/PopPhrase.interface";

export const HOOK_TEXT_POP_DURATION = 58;

const BASE_FONT_SIZE = 180;
const MIN_FONT_SIZE = 64;
const MAX_LINE_WIDTH = 1620;
const TRACKING_EM = -0.03;
const WORD_GAP_EM = 0.24;
const LEAD_START_FRAME = 0;
const LEAD_END_WITH_TAIL = 24;
const LEAD_END_ALONE = 36;
const TAIL_START_FRAME = 26;
const TAIL_LAST_START_FRAME = 40;
const MAX_WORD_STAGGER = 8;
const WORD_RISE_PX = 26;
const WORD_START_SCALE = 0.92;
const WORD_FADE_FRAMES = 6;
const SMOOTHING_WEIGHTS = [0.34, 0.25, 0.19, 0.13, 0.09];

const WIDE_CHARS = new Set(["m", "w", "M", "W", "G", "O", "Q", "D", "H", "N", "U"]);
const NARROW_CHARS = new Set([
  "i",
  "l",
  "j",
  "f",
  "t",
  "r",
  "I",
  ".",
  ",",
  ":",
  ";",
  "!",
  "'",
]);

function estimateCharAdvance(char: string): number {
  if (char === " ") {
    return WORD_GAP_EM;
  }
  if (WIDE_CHARS.has(char)) {
    return 0.82;
  }
  if (NARROW_CHARS.has(char)) {
    return 0.3;
  }
  if (char >= "A" && char <= "Z") {
    return 0.64;
  }
  return 0.55;
}

function estimateWidthEm(text: string): number {
  let sum = 0;
  for (let index = 0; index < text.length; index += 1) {
    sum += estimateCharAdvance(text[index]) + TRACKING_EM;
  }
  return Math.max(0, sum);
}

function getLeadRevealRatio(frame: number, leadEndFrame: number): number {
  return interpolate(frame, [LEAD_START_FRAME, leadEndFrame], [0.14, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function getWordStartFrame(index: number, count: number): number {
  if (count <= 1) {
    return TAIL_START_FRAME;
  }
  const availableSpan = TAIL_LAST_START_FRAME - TAIL_START_FRAME;
  const step = Math.min(MAX_WORD_STAGGER, availableSpan / (count - 1));
  return TAIL_START_FRAME + index * step;
}

function getWordProgress(frame: number, startFrame: number, fps: number): number {
  const localFrame = frame - startFrame;
  if (localFrame <= 0) {
    return 0;
  }
  return spring({
    frame: localFrame,
    fps,
    config: {
      damping: 16,
      stiffness: 210,
      mass: 0.72,
    },
  });
}

function getRawShiftX(
  frame: number,
  fps: number,
  leadWidth: number,
  leadEndFrame: number,
  tailWidths: number[],
  gapWidth: number,
  fullWidth: number,
  hasLead: boolean
): number {
  const leadRatio = hasLead ? getLeadRevealRatio(frame, leadEndFrame) : 0;
  let visibleWidth = hasLead ? leadWidth * leadRatio : 0;

  for (let index = 0; index < tailWidths.length; index += 1) {
    const startFrame = getWordStartFrame(index, tailWidths.length);
    const progress = Math.min(1, Math.max(0, getWordProgress(frame, startFrame, fps)));
    const includeGap = hasLead || index > 0;
    visibleWidth += (tailWidths[index] + (includeGap ? gapWidth : 0)) * progress;
  }

  const centerFactor = interpolate(frame, [0, 28], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return Math.max(0, ((fullWidth - visibleWidth) / 2) * centerFactor);
}

export function useHookTextPop(leadText: string, tailText: string) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cleanLead = leadText.trim();
  const tailTokens = tailText.trim().split(/\s+/).filter(Boolean);
  const hasLead = cleanLead.length > 0;
  const hasTail = tailTokens.length > 0;
  const leadEndFrame = hasTail ? LEAD_END_WITH_TAIL : LEAD_END_ALONE;

  const leadWidthEm = hasLead ? estimateWidthEm(cleanLead) : 0;
  const tailWidthsEm = tailTokens.map((word) => estimateWidthEm(word));
  const totalTailEm = tailWidthsEm.reduce((sum, width) => sum + width, 0);
  const gapCount =
    tailTokens.length > 0 ? tailTokens.length - (hasLead ? 0 : 1) : 0;
  const fullWidthEm = leadWidthEm + totalTailEm + gapCount * WORD_GAP_EM;

  const estimatedBaseWidth = fullWidthEm * BASE_FONT_SIZE;
  const fontSize =
    estimatedBaseWidth > MAX_LINE_WIDTH
      ? Math.max(
          MIN_FONT_SIZE,
          Math.round(BASE_FONT_SIZE * (MAX_LINE_WIDTH / estimatedBaseWidth))
        )
      : BASE_FONT_SIZE;

  const leadRatio = hasLead ? getLeadRevealRatio(frame, leadEndFrame) : 0;
  const visibleLeadCount = hasLead
    ? Math.max(1, Math.min(cleanLead.length, Math.round(cleanLead.length * leadRatio)))
    : 0;
  const visibleLead = cleanLead.slice(0, visibleLeadCount);
  const hiddenLead = cleanLead.slice(visibleLeadCount);

  const tailWords: PopWordState[] = tailTokens.map((text, index) => {
    const startFrame = getWordStartFrame(index, tailTokens.length);
    const localFrame = frame - startFrame;
    const progress = getWordProgress(frame, startFrame, fps);
    const offsetY = interpolate(progress, [0, 1], [WORD_RISE_PX, 0]);
    const scale = interpolate(progress, [0, 1], [WORD_START_SCALE, 1]);
    const opacity =
      localFrame <= 0
        ? 0
        : interpolate(localFrame, [0, WORD_FADE_FRAMES], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });

    return {
      text,
      offsetY,
      scale,
      opacity,
    };
  });

  const leadWidth = leadWidthEm * fontSize;
  const tailWidths = tailWidthsEm.map((widthEm) => widthEm * fontSize);
  const gapWidth = WORD_GAP_EM * fontSize;
  const fullWidth = fullWidthEm * fontSize;

  let lineShiftX = 0;
  for (let tap = 0; tap < SMOOTHING_WEIGHTS.length; tap += 1) {
    const sampleFrame = Math.max(0, frame - tap * 0.8);
    lineShiftX +=
      getRawShiftX(
        sampleFrame,
        fps,
        leadWidth,
        leadEndFrame,
        tailWidths,
        gapWidth,
        fullWidth,
        hasLead
      ) * SMOOTHING_WEIGHTS[tap];
  }

  return {
    fontSize,
    hasLead,
    visibleLead,
    hiddenLead,
    tailWords,
    lineShiftX,
  };
}
