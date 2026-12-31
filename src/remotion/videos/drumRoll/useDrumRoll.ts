import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { DrumCardItem, DrumCardSlotState } from "./DrumRoll.interface";

export const DRUM_ROLL_DURATION = 136;

const SPLIT_START_FRAME = 10;
const SPLIT_END_FRAME = 23;
const ROLL_START_FRAME = 15;
const ROLL_END_FRAME = 76;
const EXIT_START_FRAME = 120;
const EXIT_END_FRAME = 136;
const DRUM_OPEN_WIDTH = 590;
const DRUM_CLOSED_WIDTH = 18;
const VISIBLE_RADIUS = 3;

function normalizeIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

export function useDrumRoll(items: DrumCardItem[], selectedIndex?: number) {
  const frame = useCurrentFrame();
  const safeItems =
    items.length > 0 ? items : [{ tag: "Role", title: "Team member" }];
  const count = safeItems.length;
  const targetIndex = normalizeIndex(
    selectedIndex ?? Math.min(2, count - 1),
    count
  );
  const totalSteps = count + targetIndex;

  const headlineEnter = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const headlineOpacity = interpolate(frame, [0, 6], [0.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineBlur = interpolate(headlineEnter, [0, 0.7, 1], [4.5, 0.6, 0]);
  const leftHeadlineOffsetX = interpolate(headlineEnter, [0, 1], [-18, 0]);
  const rightHeadlineOffsetX = interpolate(headlineEnter, [0, 1], [18, 0]);

  const splitProgress = interpolate(
    frame,
    [SPLIT_START_FRAME, SPLIT_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const drumSlotWidth = interpolate(
    splitProgress,
    [0, 1],
    [DRUM_CLOSED_WIDTH, DRUM_OPEN_WIDTH]
  );

  const drumEnter = interpolate(frame, [14, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const drumOpacity = interpolate(frame, [14, 19], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drumEnterRotateY = interpolate(drumEnter, [0, 1], [-68, 0]);
  const drumEnterScale = interpolate(drumEnter, [0, 1], [0.86, 1]);

  const rollProgress = interpolate(
    frame,
    [ROLL_START_FRAME, ROLL_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const drumPosition = totalSteps * rollProgress;

  const lockGlow = interpolate(
    frame,
    [ROLL_END_FRAME - 4, ROLL_END_FRAME + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const heroPop = interpolate(
    frame,
    [ROLL_END_FRAME - 2, ROLL_END_FRAME + 4, ROLL_END_FRAME + 11],
    [1, 1.032, 1.015],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const centerSlot = Math.round(drumPosition);
  const cards: DrumCardSlotState[] = [];

  for (
    let virtualSlot = centerSlot - VISIBLE_RADIUS;
    virtualSlot <= centerSlot + VISIBLE_RADIUS;
    virtualSlot += 1
  ) {
    const rel = virtualSlot - drumPosition;
    const absRel = Math.abs(rel);
    if (absRel > 2.85) {
      continue;
    }

    const itemIndex = normalizeIndex(virtualSlot, count);
    const item = safeItems[itemIndex];

    const angleRad = rel * 0.42;
    const offsetY = Math.sin(angleRad) * 615;
    const offsetZ = (Math.cos(angleRad) - 1) * 260;
    const offsetX = rel * 18;
    const rotateX = -rel * 21;
    const rotateY = rel * 10;
    const baseScale = Math.max(0.72, 1 - absRel * 0.085);
    const isHero = absRel < 0.06;
    const scale = isHero ? baseScale * heroPop : baseScale;
    const opacity = interpolate(absRel, [0, 1, 2, 2.75], [1, 0.96, 0.78, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const zIndex = Math.round(100 - absRel * 20);
    const isSelectedHighlight = isHero ? lockGlow : 0;

    cards.push({
      key: `slot-${virtualSlot}`,
      tag: item.tag,
      title: item.title,
      avatarTone: itemIndex % 4,
      offsetX,
      offsetY,
      offsetZ,
      rotateX,
      rotateY,
      scale,
      opacity,
      zIndex,
      isSelectedHighlight,
    });
  }

  const exitProgress = interpolate(
    frame,
    [EXIT_START_FRAME, EXIT_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );
  const exitOffsetX = interpolate(exitProgress, [0, 1], [0, 560]);
  const exitOpacity = interpolate(exitProgress, [0, 0.42, 1], [1, 0.9, 0]);
  const exitBlurX = interpolate(exitProgress, [0, 0.25, 1], [0, 1.5, 16]);

  return {
    headlineOpacity,
    headlineBlur,
    leftHeadlineOffsetX,
    rightHeadlineOffsetX,
    drumSlotWidth,
    drumOpacity,
    drumEnterRotateY,
    drumEnterScale,
    cards,
    exitOffsetX,
    exitOpacity,
    exitBlurX,
  };
}
