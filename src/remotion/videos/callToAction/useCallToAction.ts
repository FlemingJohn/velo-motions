import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export function useCallToAction() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const buttonProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const cursorMove = spring({
    frame: frame - 66,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const cursorOffsetX = interpolate(cursorMove, [0, 1], [320, 46]);
  const cursorOffsetY = interpolate(cursorMove, [0, 1], [260, 26]);
  const cursorOpacity = interpolate(frame, [62, 74, 134, 148], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buttonPressScale = interpolate(frame, [94, 100, 108], [1, 0.93, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorScale = frame >= 94 && frame <= 104 ? 0.88 : 1;

  const rippleProgress = interpolate(frame, [98, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [1, 1.38]);
  const rippleOpacity = interpolate(rippleProgress, [0, 1], [0.55, 0]);
  const showRipple = rippleProgress > 0 && rippleProgress < 1;

  const bottomTextOpacity = interpolate(frame, [42, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    logoOpacity: logoProgress,
    logoScale: interpolate(logoProgress, [0, 1], [0.85, 1]),
    logoOffsetY: interpolate(logoProgress, [0, 1], [24, 0]),
    buttonOpacity: buttonProgress,
    buttonOffsetY: interpolate(buttonProgress, [0, 1], [36, 0]),
    buttonPressScale,
    cursorOpacity,
    cursorOffsetX,
    cursorOffsetY,
    cursorScale,
    rippleScale,
    rippleOpacity,
    showRipple,
    bottomTextOpacity,
  };
}
