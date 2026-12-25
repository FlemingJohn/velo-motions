import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export function useHeroShowcase() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoFade = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const logoLift = spring({
    frame: frame - 18,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const brandOffsetY = interpolate(logoLift, [0, 1], [180, 0]);
  const brandScale = interpolate(logoLift, [0, 1], [1.18, 0.92]);

  const firstOpacity = interpolate(frame, [26, 40, 62, 74], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const firstOffsetY = interpolate(frame, [26, 42, 62, 74], [22, 0, 0, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const secondOpacity = interpolate(frame, [68, 82, 118, 132], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const secondOffsetY = interpolate(frame, [68, 84], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const windowRise = spring({
    frame: frame - 24,
    fps,
    config: { damping: 19, stiffness: 68 },
  });
  const windowOffsetY = interpolate(windowRise, [0, 1], [540, 0]);

  const cameraScale = interpolate(frame, [92, 135], [1, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    frame,
    fps,
    logoFade,
    brandOffsetY,
    brandScale,
    firstOpacity,
    firstOffsetY,
    secondOpacity,
    secondOffsetY,
    windowOffsetY,
    cameraScale,
  };
}
