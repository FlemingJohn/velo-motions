import { Easing, interpolate, useCurrentFrame } from "remotion";

export const ECHO_WORD_DURATION = 86;

const RING_CIRCUMFERENCE = 119.38;
const CHECK_LENGTH = 28;

export function useEchoWord() {
  const frame = useCurrentFrame();

  const entryProgress = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryOffsetX = interpolate(entryProgress, [0, 1], [460, 0]);
  const entryBlur = interpolate(frame, [0, 7], [6, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const entryOpacity = interpolate(frame, [0, 5], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const macroScale = interpolate(frame, [0, 21], [1.62, 1.04], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zoomOutScale = interpolate(frame, [21, 48], [1.04, 0.62], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const collapseScale = interpolate(frame, [48, 59], [0.62, 0.44], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wallScale =
    frame < 21 ? macroScale : frame < 48 ? zoomOutScale : collapseScale;

  const topRowShift = interpolate(frame, [21, 56], [190, -140], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bottomRowShift = interpolate(frame, [21, 56], [-190, 140], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nearFadeIn = interpolate(frame, [21, 29], [0, 0.92], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nearFadeOut = interpolate(frame, [48, 56], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nearOpacity = frame < 48 ? nearFadeIn : nearFadeIn * nearFadeOut;
  const nearBlur =
    frame < 30
      ? interpolate(frame, [21, 30], [4, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [48, 56], [0, 12], {
          easing: Easing.in(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const farFadeIn = interpolate(frame, [24, 33], [0, 0.72], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const farFadeOut = interpolate(frame, [45, 53], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const farOpacity = frame < 45 ? farFadeIn : farFadeIn * farFadeOut;
  const farBlur =
    frame < 34
      ? interpolate(frame, [24, 34], [6, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [45, 53], [1, 14], {
          easing: Easing.in(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const heroMorphOut = interpolate(frame, [59, 64], [1, 0], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroMorphBlur = interpolate(frame, [59, 64], [0, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroOpacity = frame < 59 ? entryOpacity : heroMorphOut;
  const heroBlur = frame < 59 ? entryBlur : heroMorphBlur;

  const showGrid = frame < 65;
  const showStatusPill = frame >= 59;

  const statusOpacity = interpolate(frame, [59, 64], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statusScale = interpolate(frame, [59, 67], [0.88, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labelOpacity = interpolate(frame, [61, 67], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labelBlur = interpolate(frame, [61, 67], [8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const iconOpacity = interpolate(frame, [62, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spinProgress = interpolate(frame, [62, 72], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ringDashOffset = interpolate(
    spinProgress,
    [0, 0.55, 1],
    [82, 54, 0]
  );

  const ringRotation = interpolate(spinProgress, [0, 1], [-220, 0]);

  const checkProgress = interpolate(frame, [72, 78], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const checkDashOffset = interpolate(checkProgress, [0, 1], [CHECK_LENGTH, 0]);

  const iconScale = interpolate(frame, [72, 75, 79], [1, 1.08, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    showGrid,
    showStatusPill,
    wallScale,
    entryOffsetX,
    heroOpacity,
    heroBlur,
    topRowShift,
    bottomRowShift,
    nearOpacity,
    nearBlur,
    farOpacity,
    farBlur,
    statusOpacity,
    statusScale,
    labelOpacity,
    labelBlur,
    iconOpacity,
    ringCircumference: RING_CIRCUMFERENCE,
    ringDashOffset,
    ringRotation,
    checkLength: CHECK_LENGTH,
    checkDashOffset,
    iconScale,
  };
}
