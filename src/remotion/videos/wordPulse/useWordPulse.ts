import { Easing, interpolate, useCurrentFrame } from "remotion";

export const WORD_PULSE_DURATION = 135;

const DEFAULT_WORDS = ["Build", "faster", "launch", "sharper", "today"];

function getNormalizedWords(words: string[]): string[] {
  const cleaned = words.map((word) => word.trim()).filter(Boolean);
  if (cleaned.length > 0) {
    return cleaned.slice(0, 7);
  }
  return DEFAULT_WORDS;
}

function getWordRanges(count: number): { start: number; end: number }[] {
  if (count === 1) {
    return [{ start: 0, end: WORD_PULSE_DURATION }];
  }

  const finalDuration = Math.min(48, Math.max(32, Math.round(WORD_PULSE_DURATION / count) + 16));
  const remaining = WORD_PULSE_DURATION - finalDuration;
  const earlyCount = count - 1;
  const ranges: { start: number; end: number }[] = [];

  for (let index = 0; index < earlyCount; index += 1) {
    const start = Math.round((index / earlyCount) * remaining);
    const end = Math.round(((index + 1) / earlyCount) * remaining);
    ranges.push({ start, end });
  }

  ranges.push({ start: remaining, end: WORD_PULSE_DURATION });
  return ranges;
}

function toRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;
  if (full.length !== 6) {
    return { r: 15, g: 23, b: 42 };
  }
  const value = Number.parseInt(full, 16);
  if (Number.isNaN(value)) {
    return { r: 15, g: 23, b: 42 };
  }
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgba(hex: string, alpha: number): string {
  const { r, g, b } = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

function getFontSize(word: string): number {
  const length = word.length;
  if (length <= 5) {
    return 276;
  }
  if (length <= 8) {
    return 228;
  }
  if (length <= 11) {
    return 184;
  }
  return 148;
}

export function useWordPulse(words: string[], textColor: string) {
  const frame = useCurrentFrame();
  const safeWords = getNormalizedWords(words);
  const ranges = getWordRanges(safeWords.length);

  let activeIndex = safeWords.length - 1;
  for (let index = 0; index < ranges.length; index += 1) {
    if (frame >= ranges[index].start && frame < ranges[index].end) {
      activeIndex = index;
      break;
    }
  }

  const range = ranges[activeIndex];
  const isFinal = activeIndex === safeWords.length - 1;
  const word = safeWords[activeIndex];
  const duration = Math.max(1, range.end - range.start);
  const localFrame = frame - range.start;

  const entryScale = interpolate(localFrame, [0, 4], [1.18, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const driftEndScale = isFinal ? 0.88 : 0.82;
  const driftEndFrame = isFinal ? Math.min(26, duration - 4) : Math.max(5, duration - 4);
  const driftScale = interpolate(
    localFrame,
    [4, driftEndFrame],
    [1.03, driftEndScale],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  const exitScale = isFinal
    ? 1
    : interpolate(localFrame, [duration - 4, duration], [1, 0.8], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });

  const scale = (localFrame < 4 ? entryScale : driftScale) * exitScale;

  const entryBlur = interpolate(localFrame, [0, 4], [3.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const exitBlur = isFinal
    ? 0
    : interpolate(localFrame, [duration - 4, duration], [0, 7.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.quad),
      });
  const blurPx = entryBlur + exitBlur;

  const exitOpacity = isFinal
    ? 1
    : interpolate(localFrame, [duration - 3, duration], [1, 0.28], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const sweepEndFrame = isFinal ? Math.min(24, duration - 6) : Math.max(8, duration - 4);
  const sweepProgress = interpolate(localFrame, [4, sweepEndFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const mutedAlpha = isFinal ? 0.54 : 0.42;
  const solidStop = interpolate(sweepProgress, [0, 1], [-44, isFinal ? 68 : 48]);
  const softStop = solidStop + (isFinal ? 38 : 44);
  const entryRightBoost = interpolate(localFrame, [0, 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inkGradient =
    localFrame < 4
      ? `linear-gradient(90deg, ${rgba(textColor, mutedAlpha)} 0%, ${rgba(
          textColor,
          mutedAlpha + 0.24 * entryRightBoost
        )} 100%)`
      : `linear-gradient(90deg, ${rgba(textColor, 1)} ${solidStop.toFixed(
          1
        )}%, ${rgba(textColor, mutedAlpha)} ${softStop.toFixed(1)}%)`;

  const spotlightScale = interpolate(
    localFrame,
    [0, 6, Math.max(10, duration - 2)],
    [1.08, 1.0, 0.96],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  return {
    word,
    fontSizePx: getFontSize(word),
    scale,
    blurPx,
    opacity: exitOpacity,
    inkGradient,
    spotlightScale,
  };
}
