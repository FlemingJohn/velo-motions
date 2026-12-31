import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { WheelWordState } from "./components/promptBar/PromptBar.interface";

export const PROMPT_INPUT_DURATION = 157;

const INTRO_END = 28;
const TYPING_START = 36;
const TYPING_PREFIX_END = 62;
const FIRST_WORD_END = 76;
const WIDE_START = 88;
const WHEEL_END = 118;
const SEND_ZOOM_START = 126;
const SEND_ZOOM_END = 131;
const CLICK_START = 135;
const CLICK_PRESS = 139;
const CLICK_RELEASE = 145;

const MACRO_SCALE = 2.55;
const MACRO_LEFT_X = 972;
const MACRO_RIGHT_X = -872;
const WHEEL_ROW_PITCH = 108;
const WHEEL_SPIN_SLOTS = 4;
const CYCLE_ANCHOR = 100;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getNormalizedWords(words: string[]): string[] {
  const cleaned = words.map((word) => word.trim()).filter(Boolean);
  if (cleaned.length > 0) {
    return cleaned;
  }
  return ["demo"];
}

export function usePromptInput(
  promptPrefix: string,
  endingWords: string[],
  selectedIndex?: number
) {
  const frame = useCurrentFrame();
  const safePrefix = promptPrefix.trim();
  const safeWords = getNormalizedWords(endingWords);
  const wordCount = safeWords.length;
  const resolvedSelected = clamp(
    selectedIndex ?? wordCount - 1,
    0,
    wordCount - 1
  );

  const showHeroSparkle = frame < INTRO_END;
  const heroScale = interpolate(frame, [0, 12, INTRO_END - 1], [0.86, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const heroRotate = interpolate(frame, [0, INTRO_END - 1], [-8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const heroOpacity = interpolate(frame, [0, 6, INTRO_END - 4, INTRO_END], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showWheel = frame >= WIDE_START;

  const prefixCount = Math.round(
    interpolate(frame, [TYPING_START, TYPING_PREFIX_END], [0, safePrefix.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );
  const visiblePrefix = showWheel ? safePrefix : safePrefix.slice(0, prefixCount);

  const initialWord = safeWords[0];
  const firstWordCount = Math.round(
    interpolate(
      frame,
      [TYPING_PREFIX_END + 2, FIRST_WORD_END],
      [0, initialWord.length],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    )
  );
  const visibleTypedWord =
    frame >= TYPING_PREFIX_END + 2 ? initialWord.slice(0, firstWordCount) : "";

  const caretVisible =
    frame >= TYPING_START &&
    frame < WIDE_START &&
    (frame < FIRST_WORD_END + 3 || Math.floor(frame / 5) % 2 === 0);

  let camScale = MACRO_SCALE;
  let camX = MACRO_LEFT_X;
  let camBlur = 0;

  if (frame < WIDE_START) {
    const panProgress = interpolate(
      frame,
      [TYPING_START + 4, FIRST_WORD_END + 4],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );
    camScale = MACRO_SCALE;
    camX = interpolate(panProgress, [0, 1], [MACRO_LEFT_X, MACRO_RIGHT_X]);
    camBlur = interpolate(frame, [INTRO_END, INTRO_END + 4], [3.5, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame < SEND_ZOOM_START) {
    camScale = 1;
    camX = 0;
    camBlur = interpolate(frame, [WIDE_START, WIDE_START + 3], [2.5, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else {
    const zoomIn = interpolate(
      frame,
      [SEND_ZOOM_START, SEND_ZOOM_END],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      }
    );
    camScale = interpolate(zoomIn, [0, 1], [1, MACRO_SCALE]);
    camX = interpolate(zoomIn, [0, 1], [0, MACRO_RIGHT_X]);
    camBlur = interpolate(
      frame,
      [SEND_ZOOM_START, SEND_ZOOM_START + 2.5, SEND_ZOOM_END],
      [0, 3.2, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
  }

  const wheelProgress = interpolate(frame, [WIDE_START, WHEEL_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const targetVirtual = resolvedSelected + wordCount * CYCLE_ANCHOR;
  const wheelPosition = targetVirtual - WHEEL_SPIN_SLOTS * (1 - wheelProgress);
  const wheelBase = Math.floor(wheelPosition);
  const wheelItems: WheelWordState[] = [];

  if (showWheel) {
    for (let offset = -3; offset <= 3; offset += 1) {
      const slotIndex = wheelBase + offset;
      const distance = slotIndex - wheelPosition;
      const absDistance = Math.abs(distance);
      const opacity = interpolate(
        absDistance,
        [0, 0.55, 1, 2, 3],
        [1, 0.62, 0.42, 0.24, 0.08],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );
      const wordIndex = ((slotIndex % wordCount) + wordCount) % wordCount;
      const scale = interpolate(absDistance, [0, 1], [1, 0.96], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      wheelItems.push({
        slotKey: slotIndex,
        text: safeWords[wordIndex],
        offsetY: distance * WHEEL_ROW_PITCH,
        scale,
        opacity,
        isActive: absDistance < 0.45,
      });
    }
  }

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
  const sendActive = interpolate(frame, [CLICK_START, CLICK_PRESS + 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const sendScale = 1 - 0.14 * clickPress;
  const sendRingProgress = interpolate(
    frame,
    [CLICK_PRESS - 1, CLICK_PRESS + 11],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const sendRingOpacity =
    frame >= CLICK_PRESS - 1
      ? interpolate(sendRingProgress, [0, 0.25, 1], [0, 0.65, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const cursorVisible = frame >= 98;
  const cursorOpacity = interpolate(frame, [98, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorApproach = interpolate(frame, [98, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cursorClickGlide = interpolate(frame, [SEND_ZOOM_START + 2, CLICK_START - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const wideCursorX = interpolate(cursorApproach, [0, 1], [48, -14]);
  const wideCursorY = interpolate(cursorApproach, [0, 1], [156, 86]);
  const cursorX = interpolate(cursorClickGlide, [0, 1], [wideCursorX, 6]);
  const cursorY = interpolate(cursorClickGlide, [0, 1], [wideCursorY, 6]);
  const cursorScaleBase = interpolate(camScale, [1, MACRO_SCALE], [1.05, 0.66]);
  const cursorScale = cursorScaleBase * (1 - 0.14 * clickPress);

  return {
    showHeroSparkle,
    heroScale,
    heroRotate,
    heroOpacity,
    visiblePrefix,
    visibleTypedWord,
    caretVisible,
    showWheel,
    wheelItems,
    camScale,
    camX,
    camBlur,
    sendActive,
    sendScale,
    sendRingProgress,
    sendRingOpacity,
    cursorVisible,
    cursorOpacity,
    cursorX,
    cursorY,
    cursorScale,
  };
}
