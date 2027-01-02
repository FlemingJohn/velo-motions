import { Easing, interpolate, useCurrentFrame } from "remotion";

export const TYPED_MOTION_TITLE_DURATION = 59;

const TYPE_START_FRAME = 0;
const TYPE_END_FRAME = 34;
const GLIDE_END_FRAME = 34;
const BASE_FONT_SIZE_PX = 84;
const BASE_CHAR_COUNT = 24;
const MIN_FONT_SIZE_PX = 40;
const MIN_GLIDE_OFFSET_PX = 96;
const MAX_GLIDE_OFFSET_PX = 220;

function computeFontSizePx(length: number): number {
  if (length <= BASE_CHAR_COUNT) {
    return BASE_FONT_SIZE_PX;
  }

  return Math.max(
    MIN_FONT_SIZE_PX,
    Math.round(BASE_FONT_SIZE_PX * (BASE_CHAR_COUNT / length))
  );
}

function computeGlideStartOffsetPx(length: number, fontSizePx: number): number {
  if (length === 0) {
    return 0;
  }

  const rawOffset = Math.round(length * fontSizePx * 0.1);
  return -Math.min(
    MAX_GLIDE_OFFSET_PX,
    Math.max(MIN_GLIDE_OFFSET_PX, rawOffset)
  );
}

export function useTypedMotionTitle(text: string) {
  const frame = useCurrentFrame();
  const fullText = text.trim();
  const totalChars = fullText.length;
  const fontSizePx = computeFontSizePx(totalChars);
  const startOffsetX = computeGlideStartOffsetPx(totalChars, fontSizePx);

  const typeProgress = interpolate(
    frame,
    [TYPE_START_FRAME, TYPE_END_FRAME],
    [0, 1],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const visibleCount =
    totalChars === 0
      ? 0
      : Math.min(totalChars, Math.max(1, Math.round(typeProgress * totalChars)));

  const visibleText = fullText.slice(0, visibleCount);

  const offsetX = interpolate(
    frame,
    [TYPE_START_FRAME, GLIDE_END_FRAME],
    [startOffsetX, 0],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return {
    fullText,
    visibleText,
    fontSizePx,
    offsetX,
  };
}
