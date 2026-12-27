import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  DecodedWordState,
  ScrambleGlyph,
  ScrambleRowState,
} from "./DecodeDrop.interface";

export const DECODE_DROP_DURATION = 105;

const GLYPH_POOL = [
  "[",
  "]",
  "*",
  "=",
  "&",
  ";",
  "/",
  "<",
  ">",
  "{",
  "}",
  "#",
  "01",
  "10",
];

function deterministicIndex(seed: number): number {
  const mixed = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  const fraction = mixed - Math.floor(mixed);
  return Math.floor(fraction * GLYPH_POOL.length);
}

function buildRowGlyphs(
  rowIndex: number,
  step: number,
  count: number
): ScrambleGlyph[] {
  const glyphs: ScrambleGlyph[] = [];
  for (let slot = 0; slot < count; slot++) {
    const pick = GLYPH_POOL[deterministicIndex(rowIndex * 131 + step * 37 + slot * 17)];
    glyphs.push({
      value: pick,
      isStacked: pick === "01" || pick === "10",
    });
  }
  return glyphs;
}

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
}

function resolveFocusIndex(words: string[], focusWord: string): number {
  if (words.length === 0) {
    return 0;
  }

  const target = normalizeWord(focusWord);
  if (target.length > 0) {
    const exactIndex = words.findIndex((word) => normalizeWord(word) === target);
    if (exactIndex !== -1) {
      return exactIndex;
    }

    const partialIndex = words.findIndex((word) =>
      normalizeWord(word).includes(target)
    );
    if (partialIndex !== -1) {
      return partialIndex;
    }
  }

  return Math.floor(words.length / 2);
}

export function useDecodeDrop(sentence: string, focusWord: string) {
  const frame = useCurrentFrame();

  const words = sentence
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  const focusIndex = resolveFocusIndex(words, focusWord);

  const glyphStep = Math.floor(frame / 2);

  const upperSweep = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const upperConverge = interpolate(frame, [10, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const upperOpacity = interpolate(frame, [0, 2, 16, 22], [0.7, 0.9, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const upperBlur = interpolate(frame, [0, 4, 10, 14, 19], [16, 0, 2, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lowerSweep = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const lowerConverge = interpolate(frame, [10, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const lowerOpacity = interpolate(frame, [0, 2, 16, 21], [0.7, 0.9, 0.82, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lowerBlur = interpolate(frame, [0, 4, 10, 14, 19], [14, 0, 2.2, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const upperRow: ScrambleRowState = {
    glyphs: buildRowGlyphs(0, glyphStep, 11),
    offsetX: interpolate(upperSweep, [0, 1], [-420, -24]),
    offsetY: interpolate(upperConverge, [0, 1], [-62, 0]),
    opacity: upperOpacity,
    blurX: upperBlur,
  };

  const lowerRow: ScrambleRowState = {
    glyphs: buildRowGlyphs(1, glyphStep, 11),
    offsetX: interpolate(lowerSweep, [0, 1], [190, 24]),
    offsetY: interpolate(lowerConverge, [0, 1], [62, 0]),
    opacity: lowerOpacity,
    blurX: lowerBlur,
  };

  const nonFocusOrder: number[] = [];
  for (let i = words.length - 1; i >= 0; i--) {
    if (i !== focusIndex) {
      nonFocusOrder.push(i);
    }
  }

  const collapseProgress = interpolate(frame, [66, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const wordStates: DecodedWordState[] = words.map((text, index) => {
    const isFocus = index === focusIndex;
    const enterStart = 17 + index * 1.1;
    const enterEnd = enterStart + 5;

    const enterProgress = interpolate(frame, [enterStart, enterEnd], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const enterOpacity = interpolate(frame, [enterStart, enterStart + 3.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const initialDrop = index % 2 === 0 ? 18 : -16;
    const offsetY = interpolate(enterProgress, [0, 1], [initialDrop, 0]);

    const settleColorMix = interpolate(
      frame,
      [enterStart + 1.5, enterEnd + 1],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    if (isFocus) {
      const softenToMuted = interpolate(frame, [78, 86], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const colorMix = softenToMuted > 0 ? 1 - softenToMuted : settleColorMix;
      const isLast = index === words.length - 1;

      return {
        text,
        isFocus: true,
        opacity: enterOpacity,
        offsetY,
        colorMix,
        maxWidthEm: 20,
        marginRightEm: isLast ? 0 : interpolate(collapseProgress, [0, 1], [0.28, 0]),
      };
    }

    const peelPosition = nonFocusOrder.indexOf(index);
    const peelSpan = Math.max(1, nonFocusOrder.length);
    const peelStart = 53 + (peelPosition / peelSpan) * 11;
    const peelEnd = peelStart + 4.5;

    const peelOpacity = interpolate(frame, [peelStart, peelEnd], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const prePeelSoften = interpolate(frame, [peelStart - 1, peelStart + 2], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const baseWidthEm = Math.max(1.2, text.length * 0.62);
    const isLast = index === words.length - 1;

    return {
      text,
      isFocus: false,
      opacity: enterOpacity * peelOpacity,
      offsetY,
      colorMix: settleColorMix * (1 - prePeelSoften * 0.85),
      maxWidthEm: interpolate(collapseProgress, [0, 1], [baseWidthEm, 0]),
      marginRightEm: isLast ? 0 : interpolate(collapseProgress, [0, 1], [0.28, 0]),
    };
  });

  const gentleDriftX = interpolate(frame, [82, 95], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const whipProgress = interpolate(frame, [94, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const whipX = interpolate(whipProgress, [0, 1], [0, 440]);
  const exitOpacity = interpolate(frame, [97, 104], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitBlurX = interpolate(frame, [93, 98, 103], [0, 4, 24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    upperRow,
    lowerRow,
    wordStates,
    sentenceOffsetX: gentleDriftX + whipX,
    sentenceOpacity: exitOpacity,
    sentenceBlurX: exitBlurX,
  };
}
