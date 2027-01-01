import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { LeadPillState } from "./LeadsFlyBy.interface";

export const LEADS_FLY_BY_DURATION = 105;

const EXIT_START_FRAME = 87;
const LOOP_MIN_X = -520;
const LOOP_SPAN_X = 2840;

interface PillTrack {
  startX: number;
  y: number;
  speed: number;
  scale: number;
  opacity: number;
  blur: number;
  zIndex: number;
  toneIndex: number;
}

const PILL_TRACKS: PillTrack[] = [
  { startX: 160, y: 185, speed: 2.0, scale: 0.3, opacity: 0.52, blur: 1.4, zIndex: 2, toneIndex: 0 },
  { startX: 860, y: 465, speed: 2.2, scale: 0.32, opacity: 0.45, blur: 1.6, zIndex: 2, toneIndex: 1 },
  { startX: 1480, y: 315, speed: 2.1, scale: 0.29, opacity: 0.5, blur: 1.5, zIndex: 2, toneIndex: 2 },
  { startX: 2040, y: 695, speed: 2.3, scale: 0.31, opacity: 0.48, blur: 1.5, zIndex: 2, toneIndex: 3 },
  { startX: 2480, y: 920, speed: 2.0, scale: 0.33, opacity: 0.5, blur: 1.3, zIndex: 2, toneIndex: 0 },
  { startX: 420, y: 910, speed: 4.1, scale: 0.54, opacity: 0.84, blur: 0.6, zIndex: 6, toneIndex: 2 },
  { startX: 1120, y: 145, speed: 4.4, scale: 0.58, opacity: 0.86, blur: 0.5, zIndex: 6, toneIndex: 0 },
  { startX: 1710, y: 400, speed: 4.2, scale: 0.52, opacity: 0.78, blur: 0.7, zIndex: 6, toneIndex: 1 },
  { startX: 2260, y: 810, speed: 4.6, scale: 0.56, opacity: 0.86, blur: 0.5, zIndex: 6, toneIndex: 3 },
  { startX: 2660, y: 245, speed: 4.3, scale: 0.55, opacity: 0.84, blur: 0.6, zIndex: 6, toneIndex: 2 },
  { startX: 190, y: 725, speed: 7.4, scale: 0.88, opacity: 0.98, blur: 0, zIndex: 12, toneIndex: 0 },
  { startX: 980, y: 215, speed: 7.8, scale: 0.92, opacity: 1, blur: 0, zIndex: 12, toneIndex: 1 },
  { startX: 1640, y: 745, speed: 7.6, scale: 0.96, opacity: 1, blur: 0, zIndex: 12, toneIndex: 3 },
  { startX: 2220, y: 265, speed: 8.0, scale: 0.86, opacity: 0.96, blur: 0, zIndex: 12, toneIndex: 2 },
  { startX: 2740, y: 685, speed: 7.5, scale: 0.9, opacity: 0.98, blur: 0, zIndex: 12, toneIndex: 1 },
  { startX: 740, y: 72, speed: 12.2, scale: 1.32, opacity: 0.92, blur: 2.3, zIndex: 28, toneIndex: 3 },
  { startX: 1920, y: 925, speed: 13.0, scale: 1.38, opacity: 0.9, blur: 2.6, zIndex: 28, toneIndex: 0 },
  { startX: 2620, y: 120, speed: 11.8, scale: 1.28, opacity: 0.92, blur: 2.2, zIndex: 28, toneIndex: 2 },
];

function wrapHorizontal(value: number): number {
  const shifted = (value - LOOP_MIN_X) % LOOP_SPAN_X;
  const positive = shifted < 0 ? shifted + LOOP_SPAN_X : shifted;
  return positive + LOOP_MIN_X;
}

export function useLeadsFlyBy(names: string[]) {
  const frame = useCurrentFrame();
  const safeNames = names.length > 0 ? names : ["Alex Rivera", "Maya Lin"];

  const exitProgress = interpolate(
    frame,
    [EXIT_START_FRAME, LEADS_FLY_BY_DURATION],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const exitBoost = exitProgress * 64;
  const exitBlurX = interpolate(exitProgress, [0, 0.25, 1], [0, 1.8, 17]);
  const exitOpacity = interpolate(exitProgress, [0, 0.52, 1], [1, 0.92, 0]);

  const headlineOpacity = interpolate(frame, [0, 6], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineOffsetX = interpolate(exitProgress, [0, 1], [0, -240]);

  const pills: LeadPillState[] = PILL_TRACKS.map((track, index) => {
    const baseTravel = track.startX - frame * track.speed;
    const x = wrapHorizontal(baseTravel) - exitBoost * track.speed;
    const name = safeNames[index % safeNames.length];

    return {
      id: `lead-pill-${index}`,
      name,
      x,
      y: track.y,
      scale: track.scale,
      opacity: track.opacity,
      blur: track.blur,
      zIndex: track.zIndex,
      toneIndex: track.toneIndex,
    };
  });

  return {
    pills,
    headlineOffsetX,
    headlineOpacity,
    exitBlurX,
    exitOpacity,
  };
}
