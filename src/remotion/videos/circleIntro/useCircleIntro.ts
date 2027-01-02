import { Easing, interpolate, useCurrentFrame } from "remotion";

export const CIRCLE_INTRO_DURATION = 220;

const BADGE_SIZE = 230;
const BADGE_RADIUS = BADGE_SIZE / 2;
const INTRO_GAP = 56;
const COPY_GAP = 82;
const BADGE_FINAL_X = -375;
const BADGE_FINAL_SCALE = 1.85;

const INTRO_ENTER_END = 14;
const SUBTITLE_ENTER_START = 20;
const SUBTITLE_ENTER_END = 36;
const INTRO_EXIT_START = 60;
const INTRO_EXIT_END = 72;

const GLIDE_START = 68;
const GLIDE_END = 98;

const FIRST_ENTER_START = 98;
const FIRST_ENTER_END = 114;
const FIRST_EXIT_START = 150;
const FIRST_EXIT_END = 164;

const SECOND_ENTER_START = 160;
const SECOND_ENTER_END = 176;

function getIntroTitleSize(text: string): number {
  const length = text.trim().length;
  if (length <= 12) {
    return 84;
  }
  if (length <= 16) {
    return 74;
  }
  if (length <= 22) {
    return 64;
  }
  return 54;
}

function getCopyFontSize(firstLine: string, secondLine: string): number {
  const maxLength = Math.max(firstLine.trim().length, secondLine.trim().length);
  if (maxLength <= 22) {
    return 84;
  }
  if (maxLength <= 30) {
    return 74;
  }
  if (maxLength <= 40) {
    return 64;
  }
  return 56;
}

export function useCircleIntro(
  introTitle: string,
  firstLine: string,
  secondLine: string
) {
  const frame = useCurrentFrame();

  const introTitleSize = getIntroTitleSize(introTitle);
  const introSubtitleSize = Math.round(introTitleSize * 0.48);
  const copyFontSize = getCopyFontSize(firstLine, secondLine);

  const estimatedTitleWidth = Math.min(
    740,
    Math.max(160, introTitle.trim().length * introTitleSize * 0.54)
  );
  const badgeStartX = (estimatedTitleWidth + INTRO_GAP) / 2;
  const introRightX = badgeStartX - BADGE_RADIUS - INTRO_GAP;
  const copyLeftX = BADGE_FINAL_X + BADGE_RADIUS * BADGE_FINAL_SCALE + COPY_GAP;

  const titleEnterProgress = interpolate(frame, [0, INTRO_ENTER_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleEnterProgress = interpolate(
    frame,
    [SUBTITLE_ENTER_START, SUBTITLE_ENTER_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const introExitProgress = interpolate(
    frame,
    [INTRO_EXIT_START, INTRO_EXIT_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const badgeEnterProgress = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const glideProgress = interpolate(frame, [GLIDE_START, GLIDE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.62, 0, 0.2, 1),
  });

  const badgeX = interpolate(glideProgress, [0, 1], [badgeStartX, BADGE_FINAL_X]);
  const badgeEnterScale = interpolate(badgeEnterProgress, [0, 1], [0.88, 1]);
  const badgeGlideScale = interpolate(
    glideProgress,
    [0, 1],
    [1, BADGE_FINAL_SCALE]
  );

  const firstEnterProgress = interpolate(
    frame,
    [FIRST_ENTER_START, FIRST_ENTER_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const firstExitProgress = interpolate(
    frame,
    [FIRST_EXIT_START, FIRST_EXIT_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const secondEnterProgress = interpolate(
    frame,
    [SECOND_ENTER_START, SECOND_ENTER_END],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return {
    introTitleSize,
    introSubtitleSize,
    copyFontSize,
    introRightX,
    copyLeftX,
    introTitleOpacity: titleEnterProgress * (1 - introExitProgress),
    introTitleY:
      interpolate(titleEnterProgress, [0, 1], [18, 0]) +
      interpolate(introExitProgress, [0, 1], [0, -10]),
    introTitleBlur:
      interpolate(titleEnterProgress, [0, 1], [6, 0]) +
      interpolate(introExitProgress, [0, 1], [0, 5]),
    introSubtitleOpacity: subtitleEnterProgress * (1 - introExitProgress),
    introSubtitleY:
      interpolate(subtitleEnterProgress, [0, 1], [14, 0]) +
      interpolate(introExitProgress, [0, 1], [0, -10]),
    introSubtitleBlur:
      interpolate(subtitleEnterProgress, [0, 1], [4, 0]) +
      interpolate(introExitProgress, [0, 1], [0, 5]),
    badgeX,
    badgeScale: badgeEnterScale * badgeGlideScale,
    badgeOpacity: badgeEnterProgress,
    badgeBlur: interpolate(badgeEnterProgress, [0, 1], [5, 0]),
    firstOpacity: firstEnterProgress * (1 - firstExitProgress),
    firstY:
      interpolate(firstEnterProgress, [0, 1], [22, 0]) +
      interpolate(firstExitProgress, [0, 1], [0, -18]),
    firstBlur:
      interpolate(firstEnterProgress, [0, 1], [5, 0]) +
      interpolate(firstExitProgress, [0, 1], [0, 4]),
    secondOpacity: secondEnterProgress,
    secondY: interpolate(secondEnterProgress, [0, 1], [22, 0]),
    secondBlur: interpolate(secondEnterProgress, [0, 1], [5, 0]),
  };
}
