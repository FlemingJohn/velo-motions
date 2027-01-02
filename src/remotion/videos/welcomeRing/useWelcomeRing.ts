import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  AvatarTileState,
  AvatarTileTone,
  AvatarTileVariant,
  HeadlineWordState,
} from "./WelcomeRing.interface";

export const WELCOME_RING_DURATION = 105;

const DEFAULT_AVATAR_COUNT = 18;
const MIN_AVATAR_COUNT = 6;
const MAX_AVATAR_COUNT = 36;

const START_RADIUS = 472;
const END_RADIUS = 596;
const TOTAL_ROTATION_DEG = 36;
const DEG_TO_RAD = Math.PI / 180;

const HEADLINE_START_FRAME = 4;
const HEADLINE_END_FRAME = 36;
const WORD_SETTLE_FRAMES = 12;

const TONE_SEQUENCE: AvatarTileTone[] = [
  "charcoal",
  "slate",
  "deep",
  "emerald",
  "charcoal",
  "slate",
];

const VARIANT_SEQUENCE: AvatarTileVariant[] = [0, 1, 2, 1, 0, 2];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function resolveHeadlineFontSize(text: string): number {
  const length = text.trim().length;
  if (length <= 14) {
    return 66;
  }
  if (length <= 20) {
    return 60;
  }
  if (length <= 28) {
    return 54;
  }
  if (length <= 40) {
    return 46;
  }
  return 40;
}

export function useWelcomeRing(
  headline: string,
  avatarCount: number = DEFAULT_AVATAR_COUNT
) {
  const frame = useCurrentFrame();
  const lastFrame = WELCOME_RING_DURATION - 1;
  const safeCount = Math.round(
    clamp(avatarCount, MIN_AVATAR_COUNT, MAX_AVATAR_COUNT)
  );

  const ringRadius = interpolate(frame, [0, lastFrame], [START_RADIUS, END_RADIUS], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.24, 0.08, 0.36, 1),
  });

  const rotationDeg = interpolate(frame, [0, lastFrame], [0, TOTAL_ROTATION_DEG], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 0.06, 0.38, 1),
  });

  const ringScale = interpolate(ringRadius, [START_RADIUS, END_RADIUS], [0.96, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const expansionBlurFactor = interpolate(
    frame,
    [0, 28, lastFrame],
    [0.12, 0.38, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const rotationRad = rotationDeg * DEG_TO_RAD;
  const angleOffset = -Math.PI / 2 + Math.PI / safeCount;

  const tiles: AvatarTileState[] = Array.from(
    { length: safeCount },
    (_, index) => {
      const baseAngle = (index / safeCount) * Math.PI * 2 + angleOffset;
      const theta = baseAngle + rotationRad;
      const x = Math.cos(theta) * ringRadius;
      const y = Math.sin(theta) * ringRadius;

      const absY = Math.abs(y);
      const absX = Math.abs(x);

      const yEdge = clamp((absY - 380) / 185, 0, 1);
      const xEdge = clamp((absX - 540) / 260, 0, 1);
      const edgeProximity = Math.max(yEdge, xEdge * 0.72);

      const blurPx =
        Math.round(edgeProximity * edgeProximity * 3.8 * expansionBlurFactor * 100) /
        100;
      const blurValue = blurPx <= 0.05 ? "none" : `blur(${blurPx}px)`;

      const edgeFade = interpolate(absY, [495, 620], [1, 0.74], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const depthOffset = Math.sin(index * 1.17) * 0.025;
      const opacity = clamp(edgeFade + depthOffset, 0.72, 1);

      const zIndex = 10 + Math.round(((y / ringRadius) * 0.5 + 0.5) * 8);

      return {
        key: `avatar-tile-${index}`,
        x: Math.round(x * 100) / 100,
        y: Math.round(y * 100) / 100,
        scale: Math.round((ringScale + Math.cos(index * 0.9) * 0.015) * 1000) / 1000,
        opacity: Math.round(opacity * 1000) / 1000,
        blurValue,
        zIndex,
        tone: TONE_SEQUENCE[index % TONE_SEQUENCE.length],
        variant: VARIANT_SEQUENCE[index % VARIANT_SEQUENCE.length],
      };
    }
  );

  const cleanHeadline = headline.trim();
  const rawWords = cleanHeadline.length > 0 ? cleanHeadline.split(/\s+/) : [];
  const headlineSizePx = resolveHeadlineFontSize(cleanHeadline);

  const maxStaggerSpan =
    HEADLINE_END_FRAME - HEADLINE_START_FRAME - WORD_SETTLE_FRAMES;
  const wordStagger =
    rawWords.length > 1 ? maxStaggerSpan / (rawWords.length - 1) : 0;

  const words: HeadlineWordState[] = rawWords.map((word, index) => {
    const startFrame = HEADLINE_START_FRAME + index * wordStagger;
    const endFrame = startFrame + WORD_SETTLE_FRAMES;

    const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const opacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const blurPx = Math.round((1 - progress) * 10 * 100) / 100;
    const blurValue = blurPx <= 0.02 ? "none" : `blur(${blurPx}px)`;
    const offsetY = Math.round((1 - progress) * 10 * 100) / 100;

    return {
      key: `headline-word-${index}`,
      word,
      opacity: Math.round(opacity * 1000) / 1000,
      blurValue,
      offsetY,
    };
  });

  return {
    tiles,
    words,
    headlineSizePx,
  };
}
