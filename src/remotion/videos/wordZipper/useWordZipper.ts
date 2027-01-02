import { Easing, interpolate, useCurrentFrame } from "remotion";

export const WORD_ZIPPER_DURATION = 86;

export interface ZipperWordState {
  id: string;
  word: string;
  offsetX: number;
  offsetY: number;
  opacity: number;
  inkMix: number;
}

export interface WordZipperMotion {
  words: ZipperWordState[];
  fontSizePx: number;
  lineOffsetX: number;
}

const DEFAULT_FONT_SIZE = 74;
const MIN_FONT_SIZE = 40;
const MAX_LINE_WIDTH = 1580;
const SETTLE_FRAMES = 13;
const MAX_STAGGER_FRAMES = 8;
const MIN_STAGGER_FRAMES = 2;
const MAX_STAGGER_SPAN = 30;
const OPACITY_RAMP_FRAMES = 4;
const START_INK_MIX = 38;
const FINAL_INK_MIX = 100;

export function useWordZipper(text: string): WordZipperMotion {
  const frame = useCurrentFrame();
  const rawWords = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.toUpperCase());

  const count = rawWords.length;
  if (count === 0) {
    return {
      words: [],
      fontSizePx: DEFAULT_FONT_SIZE,
      lineOffsetX: 0,
    };
  }

  const fullText = rawWords.join(" ");
  const estimatedEm = Math.max(8, fullText.length * 0.65);
  const fontSizePx = Math.round(
    Math.max(MIN_FONT_SIZE, Math.min(DEFAULT_FONT_SIZE, MAX_LINE_WIDTH / estimatedEm))
  );

  const staggerFrames =
    count > 1
      ? Math.min(
          MAX_STAGGER_FRAMES,
          Math.max(MIN_STAGGER_FRAMES, MAX_STAGGER_SPAN / (count - 1))
        )
      : 0;

  const entryOffsetY = Math.round(fontSizePx * 0.56);
  const entryOffsetX = Math.round(fontSizePx * 0.2);

  const words: ZipperWordState[] = rawWords.map((word, index) => {
    const startFrame = index * staggerFrames;
    const endFrame = startFrame + SETTLE_FRAMES;
    const directionY = index % 2 === 0 ? -1 : 1;

    const moveProgress = interpolate(frame, [startFrame, endFrame], [0, 1], {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const opacity = interpolate(
      frame,
      [startFrame, startFrame + OPACITY_RAMP_FRAMES],
      [0, 1],
      {
        easing: Easing.out(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const inkProgress = interpolate(
      frame,
      [startFrame, endFrame - 1],
      [0, 1],
      {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    return {
      id: `${index}-${word}`,
      word,
      offsetX: interpolate(moveProgress, [0, 1], [entryOffsetX, 0]),
      offsetY: interpolate(moveProgress, [0, 1], [directionY * entryOffsetY, 0]),
      opacity,
      inkMix: interpolate(inkProgress, [0, 1], [START_INK_MIX, FINAL_INK_MIX]),
    };
  });

  const lastEndFrame = (count - 1) * staggerFrames + SETTLE_FRAMES;
  const glideSpan = Math.min(1, Math.max(0, (count - 1) / 3));
  const startLineX = Math.round(fontSizePx * 0.38 * glideSpan);
  const lineOffsetX = interpolate(frame, [0, lastEndFrame], [startLineX, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    words,
    fontSizePx,
    lineOffsetX,
  };
}
