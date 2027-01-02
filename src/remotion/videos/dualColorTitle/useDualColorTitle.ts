import { Easing, interpolate, useCurrentFrame } from "remotion";

export const DUAL_COLOR_TITLE_DURATION = 55;

export interface TitleWordState {
  text: string;
  role: "lead" | "accent";
  offsetY: number;
  opacity: number;
  colorMix: number;
}

function splitWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

function computeFontSizePx(leadText: string, accentText: string): number {
  const combined = [leadText.trim(), accentText.trim()]
    .filter(Boolean)
    .join(" ");
  const length = combined.length;

  if (length <= 28) {
    return 74;
  }

  return Math.max(40, Math.round(74 * (28 / length)));
}

export function useDualColorTitle(leadText: string, accentText: string) {
  const frame = useCurrentFrame();

  const leadParts = splitWords(leadText);
  const accentParts = splitWords(accentText);

  const fontSizePx = computeFontSizePx(leadText, accentText);

  const stageScale = interpolate(
    frame,
    [0, DUAL_COLOR_TITLE_DURATION - 1],
    [0.95, 1.07],
    {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const leadWords: TitleWordState[] = leadParts.map((word, index) => {
    const delay = Math.min(index * 1.5, 6);
    const dipStart = delay;
    const dipPeak = dipStart + 9;
    const settleEnd = dipPeak + 11;

    const offsetY =
      frame < dipPeak
        ? interpolate(frame, [dipStart, dipPeak], [0, 10], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [dipPeak, settleEnd], [10, 0], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

    return {
      text: word,
      role: "lead",
      offsetY,
      opacity: 1,
      colorMix: 1,
    };
  });

  const accentWords: TitleWordState[] = accentParts.map((word, index) => {
    const delay = Math.min(index * 2.5, 10);
    const hopStart = 1 + delay;
    const hopPeak = hopStart + 8.5;
    const landFrame = hopPeak + 11.5;
    const peakOffsetY = -(18 + Math.min(index, 3) * 8);

    const offsetY =
      frame < hopPeak
        ? interpolate(frame, [hopStart, hopPeak], [0, peakOffsetY], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [hopPeak, landFrame], [peakOffsetY, 0], {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

    const colorMix = interpolate(
      frame,
      [hopPeak - 1, landFrame + 2],
      [0, 1],
      {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const opacity =
      frame < hopPeak
        ? interpolate(frame, [0, hopPeak], [0.84, 0.72], {
            easing: Easing.out(Easing.quad),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [hopPeak, landFrame + 1], [0.72, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

    return {
      text: word,
      role: "accent",
      offsetY,
      opacity,
      colorMix,
    };
  });

  return {
    fontSizePx,
    stageScale,
    words: [...leadWords, ...accentWords],
  };
}
