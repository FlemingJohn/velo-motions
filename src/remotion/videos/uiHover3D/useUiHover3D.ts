import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export function useUiHover3D() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 80 },
  });

  const tiltProgress = interpolate(frame, [34, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const smoothTilt = 1 - Math.pow(1 - tiltProgress, 3);

  const settlePan = interpolate(frame, [145, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY =
    interpolate(slideIn, [0, 1], [-120, 0]) +
    interpolate(settlePan, [0, 1], [0, 28]);
  const panX =
    interpolate(smoothTilt, [0, 1], [0, -34]) +
    interpolate(settlePan, [0, 1], [0, 46]);

  const zoom =
    interpolate(slideIn, [0, 1], [0.98, 1]) +
    interpolate(smoothTilt, [0, 1], [0, 0.08]);

  const tiltX = interpolate(smoothTilt, [0, 1], [0, 12]);
  const tiltY = interpolate(smoothTilt, [0, 1], [0, 18]);
  const tiltZ = interpolate(smoothTilt, [0, 1], [0, -1.8]);

  const getCardLift = (index: number) => {
    const startLift = 62 + index * 4;
    const peakLift = startLift + 16;
    const startDrop = 122 + index * 3;
    const endDrop = startDrop + 18;

    const up = interpolate(frame, [startLift, peakLift], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const down = interpolate(frame, [startDrop, endDrop], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const smoothUp = 1 - Math.pow(1 - up, 3);
    const smoothDown = down * down * (3 - 2 * down);
    return Math.max(0, smoothUp - smoothDown);
  };

  return {
    frame,
    panX,
    panY,
    zoom,
    tiltX,
    tiltY,
    tiltZ,
    getCardLift,
  };
}
