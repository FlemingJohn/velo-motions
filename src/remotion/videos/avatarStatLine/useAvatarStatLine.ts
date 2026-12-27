import { Easing, interpolate, useCurrentFrame } from "remotion";

export const AVATAR_STAT_LINE_DURATION = 90;

export interface AvatarItemState {
  offsetX: number;
  opacity: number;
  zIndex: number;
  tintIndex: number;
}

function getLeadCharCount(statLine: string): number {
  const words = statLine.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) {
    return statLine.length;
  }
  const firstTwo = `${words[0]} ${words[1]}`;
  return firstTwo.length;
}

export function useAvatarStatLine(statLine: string, avatarCount = 4) {
  const frame = useCurrentFrame();
  const safeCount = Math.max(1, Math.min(8, Math.round(avatarCount)));

  const avatars: AvatarItemState[] = Array.from(
    { length: safeCount },
    (_, index) => {
      const startFrame = index === 0 ? 0 : index * 2;
      const endFrame = startFrame + 10;
      const startOffset = 90 + index * 170;

      const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const opacity = interpolate(
        frame,
        [Math.max(0, startFrame - 1), startFrame + 4],
        [index === 0 ? 0.85 : 0.25, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

      return {
        offsetX: interpolate(progress, [0, 1], [startOffset, 0]),
        opacity,
        zIndex: index + 1,
        tintIndex: index % 4,
      };
    }
  );

  const pullbackProgress = interpolate(frame, [30, 48], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const groupScale = interpolate(pullbackProgress, [0, 1], [1.46, 1]);
  const groupX = interpolate(pullbackProgress, [0, 1], [140, 0]);

  const leadLength = getLeadCharCount(statLine);
  const tailLength = Math.max(0, statLine.length - leadLength);

  const typeProgress = interpolate(frame, [32, 58], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const visibleCount =
    tailLength === 0
      ? statLine.length
      : leadLength + Math.round(tailLength * typeProgress);

  const visibleText = statLine.slice(0, visibleCount);
  const isCompact = statLine.length > 38;

  return {
    avatars,
    groupScale,
    groupX,
    visibleText,
    fullText: statLine,
    isCompact,
  };
}
