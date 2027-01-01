import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { TypingDotState } from "./ChatBubble.interface";

export const CHAT_BUBBLE_DURATION = 115;

const COMPACT_WIDTH = 560;
const EXPANDED_WIDTH = 1020;
const COMPACT_HEIGHT = 202;
const CHARS_PER_LINE = 37;
const BASE_EXPANDED_HEIGHT = 172;
const LINE_HEIGHT_PX = 57;

function estimateExpandedHeight(message: string): number {
  const cleanLength = message.trim().length;
  const lineCount = Math.max(1, Math.ceil(cleanLength / CHARS_PER_LINE));
  return Math.max(226, BASE_EXPANDED_HEIGHT + lineCount * LINE_HEIGHT_PX);
}

export function useChatBubble(message: string) {
  const frame = useCurrentFrame();
  const trimmedMessage = message.trim();

  const enterProgress = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardScale = interpolate(enterProgress, [0, 1], [0.97, 1]);
  const cardOpacity = interpolate(enterProgress, [0, 1], [0.88, 1]);

  const expandProgress = interpolate(frame, [27, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const expandedHeight = estimateExpandedHeight(trimmedMessage);
  const cardWidth = interpolate(
    expandProgress,
    [0, 1],
    [COMPACT_WIDTH, EXPANDED_WIDTH]
  );
  const cardHeight = interpolate(
    expandProgress,
    [0, 1],
    [COMPACT_HEIGHT, expandedHeight]
  );

  const dotsGroupOpacity = interpolate(frame, [25, 31], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dots: TypingDotState[] = [0, 1, 2].map((index) => {
    const wave = Math.sin(frame * 0.42 - index * 1.15);
    const normalized = (wave + 1) / 2;
    return {
      opacity: interpolate(normalized, [0, 1], [0.28, 0.85]),
      offsetY: interpolate(normalized, [0, 1], [0, -4]),
    };
  });

  const typeProgress = interpolate(frame, [35, 63], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleCharCount =
    frame < 35 ? 0 : Math.round(trimmedMessage.length * typeProgress);
  const visibleMessage = trimmedMessage.slice(0, visibleCharCount);

  const statusProgress = interpolate(frame, [69, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return {
    cardScale,
    cardOpacity,
    cardWidth,
    cardHeight,
    dotsGroupOpacity,
    dots,
    visibleMessage,
    statusOpacity: interpolate(statusProgress, [0, 1], [0, 0.86]),
    statusOffsetY: interpolate(statusProgress, [0, 1], [7, 0]),
  };
}
