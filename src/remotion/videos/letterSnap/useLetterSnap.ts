import { Easing, interpolate, useCurrentFrame } from "remotion";

export const LETTER_SNAP_DURATION = 88;

export interface LetterMotionState {
  char: string;
  offsetX: number;
  offsetY: number;
  rotate: number;
  scale: number;
  opacity: number;
  blur: number;
  isKeystoneDropping: boolean;
}

function deterministicUnit(seed: number): number {
  const mixed = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return mixed - Math.floor(mixed);
}

function deterministicSigned(seed: number): number {
  return deterministicUnit(seed) * 2 - 1;
}

function getLetterScatter(index: number, total: number, isKeystone: boolean) {
  if (isKeystone) {
    return {
      startX: deterministicSigned(index + 17) * 34,
      startY: -360,
      startRotate: deterministicSigned(index + 41) * 14,
      startScale: 0.96,
      delay: 0,
    };
  }

  const normalized = total > 1 ? index / (total - 1) - 0.5 : 0;
  const spreadX = normalized * 340 + deterministicSigned(index * 7 + 3) * 190;
  const sideY = index % 2 === 0 ? -1 : 1;
  const spreadY = sideY * (170 + deterministicUnit(index * 13 + 5) * 210);
  const startRotate =
    (index % 3 === 0 ? 1 : -1) * (48 + deterministicUnit(index * 19 + 11) * 72);
  const startScale = 0.88 + deterministicUnit(index * 23 + 9) * 0.24;

  const orderRank =
    ((index * 5 + 2) % Math.max(1, total - 1)) / Math.max(1, total - 1);
  const delay = Math.round(orderRank * 7);

  return {
    startX: spreadX,
    startY: spreadY,
    startRotate,
    startScale,
    delay,
  };
}

export function useLetterSnap(word: string) {
  const frame = useCurrentFrame();
  const characters = Array.from(word);
  const total = characters.length;
  const keystoneIndex =
    total > 2 ? Math.floor(total * 0.45) : Math.max(0, total - 1);

  let keystoneBlurY = 0;

  const letters: LetterMotionState[] = characters.map((char, index) => {
    if (char === " ") {
      return {
        char,
        offsetX: 0,
        offsetY: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        blur: 0,
        isKeystoneDropping: false,
      };
    }

    const isKeystone = index === keystoneIndex && total > 2;
    const scatter = getLetterScatter(index, total, isKeystone);

    if (isKeystone) {
      const hoverProgress = interpolate(frame, [0, 14], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const dropProgress = interpolate(frame, [16, 23], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const settleProgress = interpolate(frame, [23, 27], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const offsetX = interpolate(hoverProgress, [0, 1], [scatter.startX, 0]);
      const hoverY = interpolate(hoverProgress, [0, 1], [-420, -210]);
      const offsetY =
        frame < 16
          ? hoverY
          : interpolate(dropProgress, [0, 1], [-210, 0]);

      const rotate = interpolate(hoverProgress, [0, 1], [scatter.startRotate, 0]);
      const scale =
        frame < 23
          ? interpolate(hoverProgress, [0, 1], [scatter.startScale, 1])
          : interpolate(settleProgress, [0, 0.5, 1], [1.04, 0.985, 1]);

      const opacity = interpolate(frame, [0, 12], [0.68, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const velocityBlur = interpolate(
        frame,
        [16, 19.5, 23],
        [0, 15, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

      const entryBlur = interpolate(frame, [0, 8], [3.5, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      keystoneBlurY = velocityBlur;

      return {
        char,
        offsetX,
        offsetY,
        rotate,
        scale,
        opacity,
        blur: entryBlur,
        isKeystoneDropping: velocityBlur > 0.3,
      };
    }

    const startFrame = scatter.delay;
    const endFrame = startFrame + 14;

    const travelProgress = interpolate(frame, [startFrame, endFrame], [0, 1], {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const rotateProgress = interpolate(
      frame,
      [startFrame + 2, endFrame],
      [0, 1],
      {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const offsetX = interpolate(travelProgress, [0, 1], [scatter.startX, 0]);
    const offsetY = interpolate(travelProgress, [0, 1], [scatter.startY, 0]);
    const rotate = interpolate(
      rotateProgress,
      [0, 1],
      [scatter.startRotate, 0]
    );
    const scale = interpolate(travelProgress, [0, 1], [scatter.startScale, 1]);

    const opacity = interpolate(
      frame,
      [startFrame, endFrame - 2],
      [0.56, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const midBlur = interpolate(
      frame,
      [startFrame, startFrame + 4, endFrame - 2],
      [4.2, 2.8, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    return {
      char,
      offsetX,
      offsetY,
      rotate,
      scale,
      opacity,
      blur: midBlur,
      isKeystoneDropping: false,
    };
  });

  const captionOpacity = interpolate(frame, [30, 42], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const captionOffsetY = interpolate(frame, [30, 42], [14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    letters,
    keystoneBlurY,
    captionOpacity,
    captionOffsetY,
  };
}
