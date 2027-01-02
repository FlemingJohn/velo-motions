import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  HeadlineWordState,
  RingTileIcon,
  RingTileState,
} from "./ImageRing.interface";

export const IMAGE_RING_DURATION = 103;

const TILE_ICONS: RingTileIcon[] = [
  "code",
  "bolt",
  "layers",
  "cloud",
  "chart",
  "git",
  "chat",
  "db",
  "mail",
  "shield",
];

const RING_RADIUS = 158;
const DEG_TO_RAD = Math.PI / 180;

function resolveHeadlineFontSize(text: string): number {
  const length = text.trim().length;
  if (length <= 18) {
    return 68;
  }
  if (length <= 28) {
    return 60;
  }
  if (length <= 40) {
    return 52;
  }
  return 44;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function useImageRing(text: string) {
  const frame = useCurrentFrame();
  const introT = clamp(frame / 48, 0, 1);

  const ringScale = interpolate(frame, [0, 48], [3.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const baseTiltYDeg = interpolate(frame, [0, 48], [18, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const edgeOnBell = Math.sin(Math.pow(introT, 1.35) * Math.PI);

  const driftTiltYDeg = interpolate(frame, [48, IMAGE_RING_DURATION - 1], [0, -5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const ringTiltYDeg = baseTiltYDeg + edgeOnBell * 52 + driftTiltYDeg;

  const baseTiltXDeg = interpolate(frame, [0, 48], [6, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const ringTiltXDeg = baseTiltXDeg + Math.sin(introT * Math.PI) * 3;

  const introSpinDeg = interpolate(frame, [0, 48], [-132, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const driftSpinDeg = interpolate(frame, [48, IMAGE_RING_DURATION - 1], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const ringSpinDeg = introSpinDeg + driftSpinDeg;

  const ringSlideX = interpolate(frame, [0, 48], [320, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const introIconReveal = interpolate(frame, [18, 46], [0.16, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const effectiveRadius = RING_RADIUS * ringScale;
  const tiltYRad = ringTiltYDeg * DEG_TO_RAD;
  const tiltXRad = ringTiltXDeg * DEG_TO_RAD;
  const spinRad = ringSpinDeg * DEG_TO_RAD;

  const cosY = Math.cos(tiltYRad);
  const sinY = Math.sin(tiltYRad);
  const cosX = Math.cos(tiltXRad);
  const sinX = Math.sin(tiltXRad);

  const tiles: RingTileState[] = TILE_ICONS.map((icon, index) => {
    const baseAngle = (index / TILE_ICONS.length) * Math.PI * 2 - Math.PI / 2;
    const theta = baseAngle + spinRad;
    const localX = Math.cos(theta) * effectiveRadius;
    const localY = Math.sin(theta) * effectiveRadius;

    const rotX = localX * cosY;
    const rotZ = -localX * sinY;
    const y = localY * cosX - rotZ * sinX;
    const z = localY * sinX + rotZ * cosX;

    const depthRange = Math.max(1, effectiveRadius);
    const depthNorm = clamp((z / depthRange) * 0.5 + 0.5, 0, 1);

    const tileOpacity = interpolate(depthNorm, [0, 1], [0.84, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const depthIconFactor = interpolate(depthNorm, [0, 1], [0.68, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const shadowAlpha = interpolate(depthNorm, [0, 1], [0.06, 0.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      key: `tile-${icon}`,
      icon,
      x: rotX,
      y,
      z,
      scale: ringScale,
      opacity: tileOpacity,
      iconOpacity: introIconReveal * depthIconFactor,
      zIndex: Math.round(depthNorm * 100),
      shadowAlpha,
    };
  });

  const cleanText = text.trim();
  const rawWords = cleanText.length > 0 ? cleanText.split(/\s+/) : [];
  const headlineSizePx = resolveHeadlineFontSize(cleanText);
  const headlineOpacity = interpolate(frame, [46, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wordStep = rawWords.length > 1 ? Math.min(8, 28 / rawWords.length) : 0;

  const words: HeadlineWordState[] = rawWords.map((word, index) => {
    const startFrame = 48 + index * wordStep;
    const opacity = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const crisp = interpolate(
      frame,
      [startFrame + 3, startFrame + 15],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );

    const offsetY = interpolate(frame, [startFrame, startFrame + 10], [8, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    return {
      key: `word-${index}`,
      word,
      opacity,
      crisp,
      offsetY,
    };
  });

  return {
    tiles,
    words,
    ringSlideX,
    headlineSizePx,
    headlineOpacity,
  };
}
