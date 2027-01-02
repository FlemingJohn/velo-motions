import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { LeadWordMotion } from "./SpotlightTextBlock.interface";

export const SPOTLIGHT_TEXT_BLOCK_DURATION = 79;

const LIFT_DISTANCE = -62;

function splitWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export function useSpotlightTextBlock(leadText: string, highlightWord: string) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = splitWords(leadText);
  const totalSteps = Math.max(1, words.length);
  const totalChars = leadText.trim().length + highlightWord.trim().length;
  const isCompact = totalChars > 34;

  const leadItems: LeadWordMotion[] = words.map((text, index) => {
    const startFrame = Math.pow(index / totalSteps, 1.35) * 9 + 1.5;
    const progress = spring({
      frame: Math.max(0, frame - startFrame),
      fps,
      config: {
        damping: 16,
        stiffness: 150,
        mass: 0.72,
      },
    });

    const offsetY = interpolate(progress, [0, 1], [0, LIFT_DISTANCE]);

    return {
      text,
      offsetY,
      opacity: 1,
    };
  });

  const pillStartFrame = 10.8;
  const pillProgress = spring({
    frame: Math.max(0, frame - pillStartFrame),
    fps,
    config: {
      damping: 14,
      stiffness: 145,
      mass: 0.78,
    },
  });

  const pillOffsetY = interpolate(pillProgress, [0, 1], [0, LIFT_DISTANCE]);

  const pillVelocity = Math.abs(1 - pillProgress);
  const pillScale =
    frame < pillStartFrame
      ? 1
      : interpolate(Math.min(1, pillVelocity), [0, 1], [1, 0.965]);

  const pillTint = interpolate(frame, [10, 32], [0.06, 0.24], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillShadowOpacity = interpolate(
    Math.min(1, pillVelocity),
    [0, 1],
    [0.12, 0.22],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const stageDriftX = interpolate(frame, [0, 30, 78], [-18, 0, 22], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageDriftY = interpolate(frame, [0, 28, 78], [10, 0, 68], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageScale = interpolate(frame, [0, 30, 78], [0.985, 1.005, 1.068], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    isCompact,
    leadItems,
    pillOffsetY,
    pillScale,
    pillTint,
    pillShadowOpacity,
    stageDriftX,
    stageDriftY,
    stageScale,
  };
}
