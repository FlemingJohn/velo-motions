import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  IntegrationNodeInput,
  OrbitNodeState,
  OrbitRingState,
} from "./IntegrationOrbit.interface";

export const INTEGRATION_ORBIT_DURATION = 140;

const KNOWN_ICONS = new Set([
  "code",
  "chat",
  "bolt",
  "database",
  "cloud",
  "git",
  "mail",
  "calendar",
  "layers",
  "chart",
]);

const DEFAULT_NODES: Required<IntegrationNodeInput>[] = [
  { label: "Slack", icon: "chat" },
  { label: "GitHub", icon: "git" },
  { label: "API", icon: "code" },
  { label: "Database", icon: "database" },
  { label: "Calendar", icon: "calendar" },
  { label: "Cloud", icon: "cloud" },
  { label: "Analytics", icon: "chart" },
  { label: "Email", icon: "mail" },
  { label: "Actions", icon: "bolt" },
  { label: "Layers", icon: "layers" },
];

const RING_CONFIGS = [
  { key: "ring-1", radius: 270, borderOpacity: 0.3, driftDeg: 16 },
  { key: "ring-2", radius: 410, borderOpacity: 0.25, driftDeg: -13 },
  { key: "ring-3", radius: 550, borderOpacity: 0.21, driftDeg: 9 },
  { key: "ring-4", radius: 750, borderOpacity: 0.16, driftDeg: -7 },
];

const NODE_SLOTS = [
  { ringIndex: 0, baseAngleDeg: -18 },
  { ringIndex: 0, baseAngleDeg: 152 },
  { ringIndex: 1, baseAngleDeg: -96 },
  { ringIndex: 1, baseAngleDeg: 112 },
  { ringIndex: 2, baseAngleDeg: -142 },
  { ringIndex: 2, baseAngleDeg: -44 },
  { ringIndex: 2, baseAngleDeg: 42 },
  { ringIndex: 3, baseAngleDeg: -156 },
  { ringIndex: 3, baseAngleDeg: -24 },
  { ringIndex: 3, baseAngleDeg: 20 },
];

function resolveNodeList(nodes?: IntegrationNodeInput[]) {
  const source = nodes && nodes.length > 0 ? nodes : DEFAULT_NODES;
  return NODE_SLOTS.map((_, index) => {
    const item = source[index % source.length];
    const normalizedIcon = (item.icon ?? "").trim().toLowerCase();
    const hasKnownIcon = KNOWN_ICONS.has(normalizedIcon);
    const hasCustomIcon = normalizedIcon.length > 0;
    const fallbackIcon = DEFAULT_NODES[index % DEFAULT_NODES.length].icon;

    return {
      label: item.label,
      iconKey: hasKnownIcon
        ? normalizedIcon
        : hasCustomIcon
          ? fallbackIcon
          : fallbackIcon,
      useMonogram: !hasKnownIcon && nodes !== undefined && item.icon === undefined,
    };
  });
}

export function useIntegrationOrbit(nodes?: IntegrationNodeInput[]) {
  const frame = useCurrentFrame();

  const introProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const orbitProgress = interpolate(
    frame,
    [0, INTEGRATION_ORBIT_DURATION],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const rings: OrbitRingState[] = RING_CONFIGS.map((config, index) => {
    const ringIntro = interpolate(frame, [index * 2, 16 + index * 3], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    return {
      key: config.key,
      diameterPx: config.radius * 2,
      borderOpacity: config.borderOpacity * ringIntro,
      scale: interpolate(ringIntro, [0, 1], [0.94, 1]),
    };
  });

  const resolvedNodes = resolveNodeList(nodes);

  const orbitNodes: OrbitNodeState[] = NODE_SLOTS.map((slot, index) => {
    const ring = RING_CONFIGS[slot.ringIndex];
    const angleDeg = slot.baseAngleDeg + ring.driftDeg * orbitProgress;
    const angleRad = (angleDeg * Math.PI) / 180;
    const item = resolvedNodes[index];

    const startFrame = slot.ringIndex * 2 + (index % 3);
    const nodeIntro = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    return {
      key: `node-${index}`,
      label: item.label,
      iconKey: item.iconKey,
      useMonogram: item.useMonogram,
      offsetX: Math.cos(angleRad) * ring.radius,
      offsetY: Math.sin(angleRad) * ring.radius,
      scale: interpolate(nodeIntro, [0, 1], [0.76, 1]),
      opacity: interpolate(nodeIntro, [0, 1], [0, 1]),
    };
  });

  const hubScale = interpolate(introProgress, [0, 1], [0.88, 1]);
  const hubGlowPulse = interpolate(
    frame,
    [0, 50, 95, INTEGRATION_ORBIT_DURATION],
    [0.08, 0.16, 0.11, 0.14],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return {
    rings,
    orbitNodes,
    hubScale,
    hubGlowPulse,
  };
}
