import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  EllipsisDotState,
  LeadCharState,
} from "./components/leadWord/LeadWord.interface";

export const WORD_TO_SENTENCE_DURATION = 86;

const FONT_SIZE = 276;
const TRACKING_EM = -0.032;
const STAGE_LEFT = 240;
const CARET_ANCHOR_X = 1100;
const CARET_SLOT_GAP = 30;
const DOT_BASE_OPACITY = 0.46;

const WIDE_CHARS = new Set(["m", "w", "M", "W", "G", "O", "Q", "D", "H", "N", "U"]);
const NARROW_CHARS = new Set([
  "i",
  "l",
  "j",
  "f",
  "t",
  "r",
  "I",
  ".",
  ",",
  ":",
  ";",
  "!",
  "'",
]);

function estimateCharAdvance(char: string): number {
  if (char === " ") {
    return 0.25;
  }
  if (WIDE_CHARS.has(char)) {
    return 0.82;
  }
  if (NARROW_CHARS.has(char)) {
    return 0.3;
  }
  if (char >= "A" && char <= "Z") {
    return 0.64;
  }
  return 0.54;
}

function estimateTextWidth(text: string): number {
  let emSum = 0;
  for (let index = 0; index < text.length; index += 1) {
    emSum += estimateCharAdvance(text[index]) + TRACKING_EM;
  }
  return Math.max(0, emSum * FONT_SIZE);
}

function getContinuation(leadWord: string, fullSentence: string): string {
  const trimmedLead = leadWord.trim();
  const trimmedFull = fullSentence.trim();
  if (!trimmedFull) {
    return "";
  }
  if (!trimmedLead) {
    return trimmedFull;
  }
  if (trimmedFull.toLowerCase().startsWith(trimmedLead.toLowerCase())) {
    const remainder = trimmedFull.slice(trimmedLead.length);
    if (!remainder) {
      return "";
    }
    return remainder.startsWith(" ") ? remainder : ` ${remainder}`;
  }
  return ` ${trimmedFull}`;
}

function getTypedLengthAtFrame(frame: number, totalLength: number): number {
  if (totalLength <= 0 || frame < 31) {
    return 0;
  }
  const progress = interpolate(frame, [31, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return Math.round(totalLength * progress);
}

function getRawCameraOffset(
  frame: number,
  leadWidth: number,
  continuation: string
): number {
  const typedCount = getTypedLengthAtFrame(frame, continuation.length);
  const typedWidth = estimateTextWidth(continuation.slice(0, typedCount));
  const caretWorldX = STAGE_LEFT + leadWidth + typedWidth + CARET_SLOT_GAP;
  const rawPan = Math.min(0, CARET_ANCHOR_X - caretWorldX);
  const activation = interpolate(frame, [26, 33], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return rawPan * activation;
}

export function useWordToSentenceTyping(leadWord: string, fullSentence: string) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const safeLead = leadWord.trim();
  const continuation = getContinuation(safeLead, fullSentence);
  const leadWidth = estimateTextWidth(safeLead);

  const chars: LeadCharState[] = Array.from(safeLead).map((char, index) => {
    const delay = index * 1.4;
    const rise = spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 14, stiffness: 220, mass: 0.7 },
    });
    const offsetY = interpolate(rise, [0, 1], [230, 0]);
    const opacity = interpolate(frame - delay, [0, 3], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { char, offsetY, opacity };
  });

  const dots: EllipsisDotState[] = [0, 1, 2].map((dotIndex) => {
    const hopStart = 4 + dotIndex * 1.8;
    const entry = spring({
      frame: Math.max(0, frame - hopStart),
      fps,
      config: { damping: 12, stiffness: 260, mass: 0.65 },
    });
    const entryY = interpolate(entry, [0, 1], [115, 0]);
    const bounceWave = interpolate(
      frame,
      [hopStart + 2, hopStart + 4.5, hopStart + 7.5],
      [0, 56, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.quad),
      }
    );
    const pulseScale =
      dotIndex === 2
        ? interpolate(frame, [16, 18.5, 20.5], [1, 0.7, 0.96], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;
    const collapseStart = 22 + dotIndex * 0.8;
    const collapseScale = interpolate(
      frame,
      [collapseStart, collapseStart + 5.5],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      }
    );
    const entryOpacity = interpolate(frame, [hopStart - 1, hopStart + 2], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      frame,
      [collapseStart, collapseStart + 5],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    return {
      offsetY: entryY + bounceWave,
      scale: pulseScale * collapseScale,
      opacity: DOT_BASE_OPACITY * entryOpacity * fadeOut,
    };
  });

  const inkClipRight = interpolate(frame, [19.5, 26.5], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const sweepVisible = frame >= 21 && frame < 31;
  const sweepLeftPercent = interpolate(
    frame,
    [21, 23, 25, 27, 29, 30.8],
    [2, 12, 42, 68, 92, 102.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const sweepWidthPercent = interpolate(
    frame,
    [21, 23, 25, 27, 29, 30.8],
    [118, 98, 72, 42, 18, 4.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const sweepOpacity = interpolate(
    frame,
    [21, 22.5, 25, 27.5, 29.5, 30.8],
    [0.06, 0.16, 0.34, 0.62, 0.88, 0.96],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const caretVisible = frame >= 31;
  const caretScaleY = interpolate(frame, [31, 33], [1.04, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const typedLength = getTypedLengthAtFrame(frame, continuation.length);
  const visibleContinuation = continuation.slice(0, typedLength);

  const weights = [0.32, 0.24, 0.19, 0.14, 0.11];
  let cameraX = 0;
  for (let tap = 0; tap < weights.length; tap += 1) {
    cameraX +=
      getRawCameraOffset(Math.max(0, frame - tap * 1.1), leadWidth, continuation) *
      weights[tap];
  }

  return {
    chars,
    dots,
    inkClipRight,
    sweepVisible,
    sweepLeftPercent,
    sweepWidthPercent,
    sweepOpacity,
    caretVisible,
    caretScaleY,
    visibleContinuation,
    cameraX,
  };
}
