import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export function useAiChatReply(bulletCount: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const promptIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const replyIn = spring({
    frame: frame - 14,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const scrollProgress = interpolate(frame, [84, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smoothScroll = 1 - Math.pow(1 - scrollProgress, 3);
  const scrollOffsetY = interpolate(smoothScroll, [0, 1], [0, -340]);
  const scrollBlur = interpolate(frame, [84, 96, 108], [0, 3.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closingOpacity = interpolate(frame, [88, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const followUpIn = spring({
    frame: frame - 98,
    fps,
    config: { damping: 17, stiffness: 95 },
  });

  const visibleTitleChars = (text: string) => {
    const progress = interpolate(frame, [16, 36], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return text.slice(0, Math.round(text.length * progress));
  };

  const getBulletState = (index: number, text: string) => {
    const start = 30 + index * 11;
    const end = start + 14;
    const progress = interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const opacity = interpolate(frame, [start - 2, start + 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const settle = interpolate(frame, [start, end + 6], [0.42, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const visibleText = text.slice(0, Math.round(text.length * progress));
    return {
      visibleText,
      opacity,
      settle,
      isVisible: frame >= start - 2 && index < bulletCount,
    };
  };

  return {
    promptOpacity: promptIn,
    promptOffsetY: interpolate(promptIn, [0, 1], [24, 0]),
    replyOpacity: replyIn,
    replyOffsetY: interpolate(replyIn, [0, 1], [20, 0]),
    scrollOffsetY,
    scrollBlur,
    closingOpacity,
    followUpOpacity: followUpIn,
    followUpOffsetY: interpolate(followUpIn, [0, 1], [32, 0]),
    visibleTitleChars,
    getBulletState,
  };
}
