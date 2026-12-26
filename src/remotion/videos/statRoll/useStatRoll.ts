import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { HeadlineWordState, StatTokenState } from "./StatRoll.interface";

export const STAT_ROLL_DURATION = 99;

const ROLL_START_FRAME = 18;
const ROLL_END_FRAME = 52;
const EXIT_START_FRAME = 87;
const EXIT_END_FRAME = 99;

interface ParsedNumber {
  integerPlaces: number;
  decimalPlaces: number;
  safeValue: number;
  scale: number;
  scaledTarget: number;
}

function parseTargetValue(value: number): ParsedNumber {
  const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0;
  const rounded = Number.isInteger(safeValue)
    ? safeValue
    : Number(safeValue.toFixed(2));
  const text = String(rounded);
  const dotIndex = text.indexOf(".");
  const decimalPlaces = dotIndex === -1 ? 0 : text.length - dotIndex - 1;
  const integerPart = Math.floor(rounded);
  const integerPlaces = Math.max(1, String(integerPart).length);
  const scale = 10 ** decimalPlaces;
  const scaledTarget = Math.round(rounded * scale);

  return {
    integerPlaces,
    decimalPlaces,
    safeValue: rounded,
    scale,
    scaledTarget,
  };
}

function getRollValueAtFrame(frame: number, target: number): number {
  if (frame <= ROLL_START_FRAME) {
    return 0;
  }
  if (frame >= ROLL_END_FRAME) {
    return target;
  }

  const progress = interpolate(
    frame,
    [ROLL_START_FRAME, ROLL_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return target * progress;
}

function getOdometerPosition(currentScaled: number, divisor: number): number {
  const rawIndex = Math.floor(currentScaled / divisor);
  if (divisor === 1) {
    return currentScaled;
  }
  const remainder = currentScaled % divisor;
  const carryWindow = Math.min(1, divisor);
  const carryThreshold = divisor - carryWindow;
  const carry =
    remainder > carryThreshold ? (remainder - carryThreshold) / carryWindow : 0;
  return rawIndex + carry;
}

function getBlurForVelocity(velocity: number): number {
  const clamped = Math.max(0, Math.min(1, velocity / 1.15));
  return clamped * clamped * 10.5;
}

function buildPrefixWords(
  prefixText: string,
  frame: number
): HeadlineWordState[] {
  const parts = prefixText.trim().split(/\s+/).filter(Boolean);
  return parts.map((text, index) => {
    const start = index * 1.4;
    const end = start + 6.5;
    const progress = interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const offsetY = interpolate(progress, [0, 1], [44, 0]);
    const offsetX = interpolate(progress, [0, 1], [-18, 0]);
    const opacity = interpolate(frame, [start - 0.5, start + 3], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const blur = interpolate(progress, [0, 0.75, 1], [4.5, 0.6, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      text,
      offsetY,
      offsetX,
      opacity,
      blur,
    };
  });
}

export function useStatRoll(
  prefixText: string,
  targetValue: number,
  trailingText?: string
) {
  const frame = useCurrentFrame();
  const parsed = parseTargetValue(targetValue);

  const prefixWords = buildPrefixWords(prefixText, frame);

  const entryY = interpolate(frame, [0, 9], [210, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const entryBlur = interpolate(frame, [0, 5, 9], [4.2, 1.1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

  const exitY = interpolate(exitProgress, [0, 1], [0, -195]);
  const exitBlur = interpolate(exitProgress, [0, 0.25, 1], [0, 0.8, 12]);
  const lineOpacity = interpolate(exitProgress, [0, 0.45, 1], [1, 0.92, 0]);

  const statExpand = interpolate(
    frame,
    [ROLL_START_FRAME - 1, ROLL_START_FRAME + 7],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const statOpacity = interpolate(
    frame,
    [ROLL_START_FRAME, ROLL_START_FRAME + 3.5],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const statOffsetY = interpolate(statExpand, [0, 1], [10, 0]);
  const statGap = interpolate(statExpand, [0, 1], [0, 0.26]);

  const trailingChars = trailingText ? trailingText.trim().length : 0;
  const approxStatWidth =
    parsed.integerPlaces * 58 +
    (parsed.decimalPlaces > 0 ? parsed.decimalPlaces * 58 + 26 : 0) +
    82 +
    (trailingChars > 0 ? trailingChars * 48 + 28 : 0);
  const fullStatWidth = Math.max(200, approxStatWidth);
  const statMaxWidth = fullStatWidth * statExpand;

  const currentScaled = getRollValueAtFrame(frame, parsed.scaledTarget);
  const prevScaled = getRollValueAtFrame(
    Math.max(0, frame - 0.5),
    parsed.scaledTarget
  );
  const nextScaled = getRollValueAtFrame(
    Math.min(STAT_ROLL_DURATION, frame + 0.5),
    parsed.scaledTarget
  );

  const totalPlaces = parsed.integerPlaces + parsed.decimalPlaces;
  const tokens: StatTokenState[] = [];

  for (let i = 0; i < totalPlaces; i += 1) {
    const power = totalPlaces - 1 - i;
    const divisor = 10 ** power;
    const isIntegerDigit = i < parsed.integerPlaces;
    const isLeadingInteger = isIntegerDigit && power > parsed.decimalPlaces;

    const position = getOdometerPosition(currentScaled, divisor);
    const prevPos = getOdometerPosition(prevScaled, divisor);
    const nextPos = getOdometerPosition(nextScaled, divisor);
    const velocity = Math.abs(nextPos - prevPos);
    const blurY =
      frame >= ROLL_START_FRAME && frame < ROLL_END_FRAME
        ? getBlurForVelocity(velocity)
        : 0;

    const revealWidth = isLeadingInteger
      ? interpolate(currentScaled, [divisor * 0.25, divisor * 0.95], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;

    const digitOpacity = isLeadingInteger
      ? interpolate(currentScaled, [divisor * 0.35, divisor * 0.95], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

    tokens.push({
      id: `digit-${power}`,
      kind: "digit",
      position,
      blurY,
      opacity: digitOpacity,
      hideZero: isLeadingInteger,
      revealWidth: Math.max(0.001, revealWidth),
    });

    if (parsed.decimalPlaces > 0 && i === parsed.integerPlaces - 1) {
      tokens.push({
        id: "decimal-sep",
        kind: "separator",
        char: ".",
        opacity: statOpacity,
      });
    }
  }

  const suffixOpacity = interpolate(
    frame,
    [ROLL_START_FRAME + 1, ROLL_START_FRAME + 6],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const suffixOffsetX = interpolate(
    frame,
    [ROLL_START_FRAME + 1, ROLL_START_FRAME + 9],
    [-16, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const trailingOpacity = interpolate(
    frame,
    [ROLL_START_FRAME + 10, ROLL_END_FRAME - 4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const trailingOffsetY = interpolate(
    frame,
    [ROLL_START_FRAME + 10, ROLL_END_FRAME - 2],
    [14, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return {
    prefixWords,
    tokens,
    lineOffsetY: entryY + exitY,
    lineOpacity,
    lineBlur: Math.max(entryBlur, exitBlur),
    statOpacity,
    statMaxWidth,
    statGap,
    statOffsetY,
    suffixOpacity,
    suffixOffsetX,
    trailingOpacity,
    trailingOffsetY,
  };
}
