import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { CaptionWordState, DialTick } from "./DialIn.interface";

export const DIAL_IN_DURATION = 105;

const ANGLE_STEP_DEG = 38;
const DIAL_SPIN_END = 27;
const HANDOFF_START = 27;
const HANDOFF_END = 36;
const DIAL_RADIUS = 640;
const DIAL_TOP_OFFSET_Y = 1080 - DIAL_RADIUS - 540;
const DIAL_FONT_SIZE = 134;

const ABOVE_OFFSETS = [8, 18, 28, 38, 48, 58, 68];

function formatNumber(value: number): string {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return value.toFixed(1);
}

function buildDialEntries(targetValue: number, unit: string) {
  const belowValue = Math.max(0, targetValue - 1);
  const showBelow = targetValue > 0;
  const entries: { value: number; label: string; isTarget: boolean }[] = [];

  if (showBelow) {
    entries.push({
      value: belowValue,
      label: `${formatNumber(belowValue)}${unit}`,
      isTarget: false,
    });
  }

  entries.push({
    value: targetValue,
    label: `${formatNumber(targetValue)}${unit}`,
    isTarget: true,
  });

  for (const offset of ABOVE_OFFSETS) {
    const nextValue = targetValue + offset;
    entries.push({
      value: nextValue,
      label: `${formatNumber(nextValue)}${unit}`,
      isTarget: false,
    });
  }

  return entries;
}

function splitWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export function useDialIn(
  targetValue: number,
  unit = "",
  prefixText = "",
  suffixText = ""
) {
  const frame = useCurrentFrame();

  const trimmedUnit = unit.trim();
  const compactUnit = trimmedUnit.length <= 2 ? unit : "";
  const extraUnitWord = trimmedUnit.length <= 2 ? "" : trimmedUnit;

  const entries = buildDialEntries(targetValue, compactUnit);
  const targetIndex = entries.findIndex((entry) => entry.isTarget);
  const startIndex = Math.min(entries.length - 1, targetIndex + 6);

  const spinProgress = interpolate(frame, [0, DIAL_SPIN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const currentSlot = interpolate(spinProgress, [0, 1], [startIndex, targetIndex]);

  const handoffActive = frame >= HANDOFF_START;
  const neighborFadeOut = interpolate(frame, [HANDOFF_START, 33], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ticks: DialTick[] = entries.map((entry, index) => {
    const angleDeg = (currentSlot - index) * ANGLE_STEP_DEG;
    const distance = Math.abs(angleDeg);
    const arcOpacity = interpolate(distance, [0, 26, 56, 86], [1, 0.94, 0.56, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const visibility = entry.isTarget
      ? handoffActive
        ? 0
        : arcOpacity
      : arcOpacity * neighborFadeOut;

    return {
      key: `${index}-${entry.value}`,
      label: entry.label,
      angleDeg,
      opacity: visibility,
      isTarget: entry.isTarget,
    };
  });

  const needleProgress = interpolate(frame, [0, DIAL_SPIN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const needleAngleDeg = interpolate(needleProgress, [0, 1], [50, 0]);
  const needleOpacity = interpolate(frame, [HANDOFF_START, 32], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const landProgress = interpolate(frame, [HANDOFF_START, HANDOFF_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const targetLabel = `${formatNumber(targetValue)}${compactUnit}`;
  const combinedSuffix = extraUnitWord
    ? `${extraUnitWord} ${suffixText}`.trim()
    : suffixText;
  const fullLength =
    prefixText.trim().length +
    targetLabel.length +
    combinedSuffix.trim().length +
    2;
  const captionFontSize = fullLength > 34 ? 84 : fullLength > 24 ? 96 : 112;

  const prefixWords: CaptionWordState[] = splitWords(prefixText).map(
    (text, index, list) => {
      const start = 28 + index * 3.5;
      const end = start + 6;
      return {
        text,
        opacity: interpolate(frame, [start, end - 2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        blurPx: interpolate(frame, [start, end], [10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }),
        colorMix: interpolate(
          frame,
          [start + (list.length > 1 ? 1.5 : 2), end + 2],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        ),
      };
    }
  );

  const suffixWords: CaptionWordState[] = splitWords(combinedSuffix).map(
    (text, index) => {
      const start = 34 + index * 4.5;
      const end = start + 6.5;
      return {
        text,
        opacity: interpolate(frame, [start, end - 2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        blurPx: interpolate(frame, [start, end], [10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }),
        colorMix: interpolate(frame, [start + 2, end + 2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      };
    }
  );

  return {
    ticks,
    dialRadius: DIAL_RADIUS,
    dialFontSize: DIAL_FONT_SIZE,
    needleAngleDeg,
    needleOpacity,
    handoffActive,
    landProgress,
    landOffsetY: DIAL_TOP_OFFSET_Y,
    landScale: DIAL_FONT_SIZE / captionFontSize,
    targetLabel,
    captionFontSize,
    prefixWords,
    suffixWords,
  };
}
