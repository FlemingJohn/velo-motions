import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LOGO_NUDGE_DURATION = 88;

const BADGE_SIZE = 86;
const LOCKUP_GAP = 26;
const ENTER_END_FRAME = 18;
const NUDGE_START_FRAME = 28;
const BADGE_START_FRAME = 30;

function getWordmarkFontSize(text: string): number {
  if (text.length <= 10) {
    return 84;
  }
  if (text.length <= 14) {
    return 74;
  }
  if (text.length <= 18) {
    return 64;
  }
  return 56;
}

export function useLogoNudge(wordmark: string) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fontSize = getWordmarkFontSize(wordmark);
  const centerShift = (BADGE_SIZE + LOCKUP_GAP) / 2;

  const wordEnterProgress = interpolate(frame, [0, ENTER_END_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const wordOffsetY = interpolate(wordEnterProgress, [0, 1], [28, 0]);
  const wordOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const wordBlur = interpolate(frame, [0, 14], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const nudgeProgress = spring({
    frame: frame - NUDGE_START_FRAME,
    fps,
    config: {
      damping: 19,
      stiffness: 140,
      mass: 0.85,
    },
  });

  const lockupOffsetX = centerShift * (1 - nudgeProgress);

  const badgeSpring = spring({
    frame: frame - BADGE_START_FRAME,
    fps,
    config: {
      damping: 15,
      stiffness: 180,
      mass: 0.78,
    },
  });

  const badgeScale = 0.45 + 0.55 * badgeSpring;
  const badgeOffsetX = 14 * (1 - badgeSpring);
  const badgeOffsetY = 6 * (1 - badgeSpring);
  const badgeOpacity = interpolate(
    frame,
    [BADGE_START_FRAME, BADGE_START_FRAME + 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const badgeBlur = interpolate(
    frame,
    [BADGE_START_FRAME, BADGE_START_FRAME + 11],
    [8, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return {
    gap: LOCKUP_GAP,
    fontSize,
    lockupOffsetX,
    wordOffsetY,
    wordOpacity,
    wordBlur,
    badgeScale,
    badgeOffsetX,
    badgeOffsetY,
    badgeOpacity,
    badgeBlur,
  };
}
