import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { OtherTabState } from "./components/tabStrip/TabStrip.interface";

export const CLOSE_THE_TABS_DURATION = 88;

const DEFAULT_OTHER_TABS = ["", "", "", "", "", "", "", ""];
const PAN_START = 0;
const PAN_END = 62;

export function useCloseTheTabs(otherTabs?: string[]) {
  const frame = useCurrentFrame();
  const resolvedTabs =
    otherTabs && otherTabs.length > 0 ? otherTabs : DEFAULT_OTHER_TABS;
  const tabCount = resolvedTabs.length;

  const panProgress = interpolate(frame, [PAN_START, PAN_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const camScale = interpolate(panProgress, [0, 1], [0.82, 1.0]);
  const camX = interpolate(panProgress, [0, 1], [-900, 64]);
  const camY = interpolate(panProgress, [0, 1], [472, 392]);

  const firstCloseFrame = 2;
  const lastCloseFrame = 58;
  const span = Math.max(1, tabCount - 1);

  const tabs: OtherTabState[] = resolvedTabs.map((label, index) => {
    const reverseIndex = tabCount - 1 - index;
    const dropStart =
      tabCount === 1
        ? 36
        : firstCloseFrame + (reverseIndex / span) * (lastCloseFrame - firstCloseFrame - 8);
    const liftY = interpolate(
      frame,
      [dropStart - 5, dropStart],
      [0, -24],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      }
    );
    const dropY = interpolate(
      frame,
      [dropStart, dropStart + 10],
      [0, 250],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      }
    );
    const fadeOut = interpolate(
      frame,
      [dropStart + 2, dropStart + 10],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const isDropped = frame >= dropStart + 11;

    return {
      index,
      label: label.trim(),
      offsetY: liftY + dropY,
      opacity: isDropped ? 0 : fadeOut,
      visible: !isDropped,
    };
  });

  return {
    camX,
    camY,
    camScale,
    tabs,
  };
}
