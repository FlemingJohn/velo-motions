import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { PlatformItem } from "./PlatformRoll.interface";
import type { PlatformPillState } from "./components/platformPill/PlatformPill.interface";

export const PLATFORM_ROLL_DURATION = 89;

const DEFAULT_PLATFORMS: PlatformItem[] = [
  { name: "Web", icon: "globe" },
  { name: "macOS", icon: "laptop" },
  { name: "GitHub", icon: "git" },
  { name: "Slack", icon: "chat" },
  { name: "Linear", icon: "layers" },
];

const CYCLE_ANCHOR = 40;
const FULL_WIDTH = 446;
const FULL_HEIGHT = 122;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getRollPosition(frame: number, targetVirtualIndex: number): number {
  const start = targetVirtualIndex - 3;

  if (frame < 12) {
    const settle = interpolate(frame, [0, 10], [-0.28, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return start + settle;
  }

  if (frame < 32) {
    const step = interpolate(frame, [12, 28], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return start + step;
  }

  if (frame < 52) {
    const step = interpolate(frame, [32, 48], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return start + 1 + step;
  }

  const finalStep = interpolate(frame, [52, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return start + 2 + finalStep;
}

export function usePlatformRoll(
  platforms: PlatformItem[],
  selectedIndex?: number
) {
  const frame = useCurrentFrame();
  const safePlatforms =
    platforms.length > 0
      ? platforms.map((item) => ({
          name: item.name.trim() || "App",
          icon: item.icon?.trim().toLowerCase(),
        }))
      : DEFAULT_PLATFORMS;
  const count = safePlatforms.length;
  const resolvedIndex = clamp(selectedIndex ?? count - 1, 0, count - 1);
  const targetVirtualIndex = resolvedIndex + count * CYCLE_ANCHOR;

  const wheelPosition = getRollPosition(frame, targetVirtualIndex);
  const baseSlot = Math.floor(wheelPosition);
  const lockAccent = interpolate(frame, [66, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stageDriftX = interpolate(frame, [78, 88], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  const headlineNudgeX = interpolate(frame, [0, 14, 70], [-14, 0, 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const pills: PlatformPillState[] = [];

  for (let offset = -2; offset <= 3; offset += 1) {
    const slotIndex = baseSlot + offset;
    const distance = slotIndex - wheelPosition;
    const absDistance = Math.abs(distance);

    const width = interpolate(
      distance,
      [-2, -1, 0, 0.72, 1.35, 2.2, 3],
      [FULL_WIDTH, FULL_WIDTH, FULL_WIDTH, 240, 122, 92, 68],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const height = interpolate(
      distance,
      [-2, -1, 0, 1, 2, 3],
      [FULL_HEIGHT, FULL_HEIGHT, FULL_HEIGHT, 118, 92, 68],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const radius = interpolate(
      distance,
      [-2, -1, 0, 1, 2, 3],
      [30, 30, 30, 30, 24, 18],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const offsetY = interpolate(
      distance,
      [-2, -1, 0, 1, 2, 3],
      [-296, -150, 0, 152, 286, 392],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const opacity = interpolate(
      distance,
      [-1.85, -1, 0, 1, 2, 2.85],
      [0, 0.56, 1, 0.88, 0.44, 0.16],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const labelOpacity = interpolate(
      distance,
      [-1.5, -1, 0, 0.55, 0.92],
      [0, 0.75, 1, 0.65, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const iconSize = interpolate(
      distance,
      [-2, -1, 0, 1, 2, 3],
      [76, 76, 76, 72, 54, 40],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const isSelected = slotIndex === targetVirtualIndex;
    const itemIndex = ((slotIndex % count) + count) % count;
    const item = safePlatforms[itemIndex];

    const accentStrength = isSelected && absDistance < 0.25 ? lockAccent : 0;

    pills.push({
      slotKey: slotIndex,
      name: item.name,
      icon: item.icon,
      widthPx: width,
      heightPx: height,
      radiusPx: radius,
      offsetY,
      opacity,
      labelOpacity,
      iconSizePx: iconSize,
      accentStrength,
      isPrimaryFocus: absDistance < 0.45,
    });
  }

  return {
    pills,
    stageDriftX,
    headlineNudgeX,
  };
}
