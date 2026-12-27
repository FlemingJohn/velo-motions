import { Easing, interpolate, useCurrentFrame } from "remotion";

export const LOGO_UNFOLD_DURATION = 75;

const LOCKUP_GAP = 34;
const UNFOLD_START_FRAME = 7;
const UNFOLD_END_FRAME = 31;
const EXIT_START_FRAME = 62;
const EXIT_END_FRAME = 75;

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

function getWordmarkFontSize(text: string): number {
  if (text.length <= 10) {
    return 104;
  }
  if (text.length <= 14) {
    return 92;
  }
  return 76;
}

function estimateCharAdvance(char: string): number {
  if (char === " ") {
    return 0.28;
  }
  if (WIDE_CHARS.has(char)) {
    return 0.84;
  }
  if (NARROW_CHARS.has(char)) {
    return 0.34;
  }
  if (char >= "A" && char <= "Z") {
    return 0.66;
  }
  return 0.56;
}

function estimateWordWidth(text: string, fontSize: number): number {
  let emSum = 0;
  for (let index = 0; index < text.length; index += 1) {
    emSum += estimateCharAdvance(text[index]) - 0.028;
  }
  return Math.max(120, emSum * fontSize);
}

export function useLogoUnfold(wordmark: string) {
  const frame = useCurrentFrame();
  const fontSize = getWordmarkFontSize(wordmark);
  const estimatedWidth = estimateWordWidth(wordmark, fontSize);

  const tileEnter = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const tileScale = interpolate(tileEnter, [0, 1], [0.88, 1]);
  const tileOpacity = interpolate(frame, [0, 4], [0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const unfoldProgress = interpolate(
    frame,
    [UNFOLD_START_FRAME, UNFOLD_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const centerShift = (LOCKUP_GAP + estimatedWidth) / 2;
  const lockupOffsetX = centerShift * (1 - unfoldProgress);

  const fullSlide = LOCKUP_GAP + estimatedWidth;
  const wordSlideX = -fullSlide * (1 - unfoldProgress);

  const hiddenPixels = Math.max(0, fullSlide * (1 - unfoldProgress) - LOCKUP_GAP);
  const wordClipLeftPx = unfoldProgress >= 0.995 ? -24 : hiddenPixels;

  const wordLetterSpacingEm = interpolate(
    frame,
    [UNFOLD_START_FRAME + 2, UNFOLD_END_FRAME + 2],
    [0.14, -0.028],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const wordOpacity = interpolate(
    frame,
    [UNFOLD_START_FRAME + 1, UNFOLD_START_FRAME + 4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const exitProgress = interpolate(
    frame,
    [EXIT_START_FRAME, EXIT_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const lockupScale = interpolate(exitProgress, [0, 1], [1, 0.92]);
  const lockupOffsetY = interpolate(exitProgress, [0, 1], [0, -10]);
  const lockupOpacity = interpolate(exitProgress, [0, 0.35, 1], [1, 0.88, 0]);
  const lockupBlur = interpolate(exitProgress, [0, 1], [0, 5.5]);

  return {
    gap: LOCKUP_GAP,
    fontSize,
    tileScale,
    tileOpacity,
    lockupOffsetX,
    lockupOffsetY,
    lockupScale,
    lockupOpacity,
    lockupBlur,
    wordSlideX,
    wordClipLeftPx,
    wordLetterSpacingEm,
    wordOpacity,
  };
}
