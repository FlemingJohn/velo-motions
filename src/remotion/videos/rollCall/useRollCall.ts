import { Easing, interpolate, useCurrentFrame } from "remotion";

export const ROLL_CALL_DURATION = 149;

const SLOT_SPACING = 285;
const DECK_HALF_SPAN = 166;

export interface CarouselCardState {
  offsetX: number;
  scale: number;
  opacity: number;
  zIndex: number;
  tintIndex: number;
  shadowBoost: number;
}

function wrapCentered(value: number, period: number): number {
  const half = period / 2;
  let wrapped = ((value + half) % period + period) % period - half;
  if (wrapped === -half) {
    wrapped = half;
  }
  return wrapped;
}

export function useRollCall(memberCount = 8) {
  const frame = useCurrentFrame();
  const safeMemberCount = Math.max(4, Math.min(14, Math.round(memberCount)));
  const renderCount = Math.max(safeMemberCount, 9);
  const trackWidth = renderCount * SLOT_SPACING;

  const entryProgress = interpolate(frame, [0, 9], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryOffsetX = interpolate(entryProgress, [0, 1], [-180, 0]);
  const entryBlurX = interpolate(frame, [0, 8], [16, 0], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitProgress = interpolate(frame, [136, 149], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOffsetX = interpolate(exitProgress, [0, 1], [0, 260]);
  const exitBlurX = interpolate(exitProgress, [0, 1], [0, 24]);
  const stageOpacity = interpolate(frame, [139, 149], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageOffsetX = entryOffsetX + exitOffsetX;
  const whipBlurX = Math.max(entryBlurX, exitBlurX);

  const scrollDistance = interpolate(frame, [0, 97], [0, SLOT_SPACING * 4.2], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const collapseProgress = interpolate(frame, [97, 121], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deckPositions = Array.from({ length: renderCount }, (_, idx) => {
    const t = renderCount > 1 ? idx / (renderCount - 1) : 0.5;
    return interpolate(t, [0, 1], [-DECK_HALF_SPAN, DECK_HALF_SPAN]);
  });

  const rawConveyorItems = Array.from({ length: renderCount }, (_, idx) => {
    const baseOffset = idx * SLOT_SPACING - scrollDistance;
    const x = wrapCentered(baseOffset, trackWidth);
    const centerWeight = Math.exp(-Math.pow(x / 390, 2));
    return { idx, x, centerWeight };
  });

  const sortedByX = [...rawConveyorItems].sort((a, b) => a.x - b.x);
  const rankByIdx = new Map<number, number>();
  sortedByX.forEach((entry, rank) => {
    rankByIdx.set(entry.idx, rank);
  });

  const cards: CarouselCardState[] = rawConveyorItems.map((item) => {
    const deckRank = rankByIdx.get(item.idx) ?? 0;
    const deckTargetX = deckPositions[deckRank] ?? 0;

    const conveyorScale = 0.72 + 0.52 * item.centerWeight;
    const deckScale = 0.84;

    const offsetX = interpolate(
      collapseProgress,
      [0, 1],
      [item.x, deckTargetX]
    );
    const scale = interpolate(
      collapseProgress,
      [0, 1],
      [conveyorScale, deckScale]
    );

    const conveyorZ = Math.round(item.centerWeight * 20);
    const deckZ = deckRank + 1;
    const zIndex = collapseProgress > 0.35 ? deckZ : conveyorZ;

    const shadowBoost = interpolate(
      collapseProgress,
      [0, 1],
      [item.centerWeight, deckRank === renderCount - 1 ? 0.9 : 0.3]
    );

    return {
      offsetX,
      scale,
      opacity: 1,
      zIndex,
      tintIndex: item.idx % 4,
      shadowBoost,
    };
  });

  const gradientPosition = interpolate(frame, [0, 149], [88, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    cards,
    stageOffsetX,
    stageOpacity,
    whipBlurX,
    isWhipBlurring: whipBlurX > 0.3,
    gradientPosition,
  };
}
