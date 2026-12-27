import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { PrefixWordState } from "./components/sentenceLine/SentenceLine.interface";

export const BUTTON_WORD_DURATION = 91;

const ZOOM_START = 42;
const ZOOM_END = 51;
const CLICK_START = 63;
const CLICK_PRESS = 66;
const CLICK_RELEASE = 71;
const MACRO_SCALE = 2.85;

export function useButtonWord(beforeWord: string, afterWord?: string) {
  const frame = useCurrentFrame();

  const rawPrefixWords = beforeWord.trim().split(/\s+/).filter(Boolean);
  const wordCount = Math.max(1, rawPrefixWords.length);

  const prefixWords: PrefixWordState[] = rawPrefixWords.map((word, index) => {
    const revealStart = index === 0 ? 0 : index * 9;
    const sharpStart = revealStart + 7;

    const entryOpacity =
      index === 0
        ? 1
        : interpolate(frame, [revealStart, revealStart + 4], [0, 0.48], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    const sharpBoost =
      index === 0
        ? 1
        : interpolate(frame, [sharpStart, sharpStart + 5], [0.48, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    const opacity = index === 0 ? 1 : frame < sharpStart ? entryOpacity : sharpBoost;

    const offsetY =
      index === 0
        ? 0
        : interpolate(frame, [revealStart, revealStart + 5], [6, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });

    return {
      word,
      opacity,
      offsetY,
    };
  });

  const lastPrefixDone = Math.max(24, wordCount * 9 + 6);
  const buttonAppearStart = Math.min(38, lastPrefixDone);
  const buttonOpacity = interpolate(
    frame,
    [buttonAppearStart, buttonAppearStart + 5],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const buttonEntryScale = interpolate(
    frame,
    [buttonAppearStart, buttonAppearStart + 5],
    [0.92, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const afterOpacity = afterWord?.trim()
    ? interpolate(frame, [ZOOM_START - 2, ZOOM_START + 5], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const zoomProgress = interpolate(frame, [ZOOM_START, ZOOM_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const camScale = interpolate(zoomProgress, [0, 1], [1, MACRO_SCALE]);
  const camX = interpolate(zoomProgress, [0, 1], [110, 0]);
  const camY = 0;

  const camBlur = interpolate(
    frame,
    [ZOOM_START, ZOOM_START + 3.5, ZOOM_END - 1],
    [0, 4.5, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const clickPress = interpolate(
    frame,
    [CLICK_START, CLICK_PRESS, CLICK_RELEASE],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const buttonActive = interpolate(frame, [CLICK_START, CLICK_PRESS + 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const buttonScale = buttonEntryScale * (1 - 0.06 * clickPress);

  const rippleProgress = interpolate(
    frame,
    [CLICK_PRESS - 1, CLICK_PRESS + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const rippleOpacity =
    frame >= CLICK_PRESS - 1
      ? interpolate(rippleProgress, [0, 0.25, 1], [0, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const cursorOpacity = interpolate(frame, [6, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wideCursorX = interpolate(frame, [6, ZOOM_START], [-290, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const wideCursorY = interpolate(frame, [6, ZOOM_START], [110, 74], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const glideToButton = interpolate(frame, [ZOOM_START + 4, CLICK_START - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const cursorX = interpolate(glideToButton, [0, 1], [wideCursorX, 26]);
  const cursorY = interpolate(glideToButton, [0, 1], [wideCursorY, 16]);
  const cursorMacroScale = interpolate(zoomProgress, [0, 1], [1.0, 0.68]);
  const cursorScale = cursorMacroScale * (1 - 0.14 * clickPress);

  return {
    prefixWords,
    buttonOpacity,
    buttonScale,
    buttonActive,
    afterOpacity,
    rippleProgress,
    rippleOpacity,
    camScale,
    camX,
    camY,
    camBlur,
    cursorX,
    cursorY,
    cursorScale,
    cursorOpacity,
  };
}
