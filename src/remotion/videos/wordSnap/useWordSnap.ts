import { Easing, interpolate, useCurrentFrame } from "remotion";

export const WORD_SNAP_DURATION = 150;

export interface WordItemState {
  text: string;
  offsetX: number;
  offsetY: number;
  opacity: number;
  blur: number;
  isChanged: boolean;
}

function deterministicUnit(seed: number): number {
  const mixed = Math.sin(seed * 91.7 + 217.3) * 43758.5453123;
  return mixed - Math.floor(mixed);
}

function deterministicSigned(seed: number): number {
  return deterministicUnit(seed) * 2 - 1;
}

function splitWords(sentence: string): string[] {
  return sentence.trim().split(/\s+/).filter(Boolean);
}

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getScatterPair(index: number, total: number, salt: number) {
  const spreadFactor = total > 1 ? index / (total - 1) - 0.5 : 0;
  const sideY = (index + salt) % 2 === 0 ? -1 : 1;

  const hop1X = spreadFactor * 160 + deterministicSigned(index * 7 + salt) * 140;
  const hop1Y = sideY * (95 + deterministicUnit(index * 11 + salt) * 145);

  const hop2X =
    spreadFactor * 280 + deterministicSigned(index * 13 + salt + 19) * 190;
  const hop2Y = -sideY * (105 + deterministicUnit(index * 17 + salt + 23) * 155);

  return { hop1X, hop1Y, hop2X, hop2Y };
}

export function useWordSnap(beforeSentence: string, afterSentence: string) {
  const frame = useCurrentFrame();

  const beforeWords = splitWords(beforeSentence);
  const afterWords = splitWords(afterSentence);

  const beforeNormalized = new Set(beforeWords.map(normalizeWord));
  const afterNormalized = new Set(afterWords.map(normalizeWord));

  const sharedScatterByWord = new Map<
    string,
    { hop2X: number; hop2Y: number }
  >();

  beforeWords.forEach((word, index) => {
    const key = normalizeWord(word);
    const pair = getScatterPair(index, beforeWords.length, 3);
    if (key && afterNormalized.has(key) && !sharedScatterByWord.has(key)) {
      sharedScatterByWord.set(key, { hop2X: pair.hop2X, hop2Y: pair.hop2Y });
    }
  });

  const maxLength = Math.max(beforeSentence.length, afterSentence.length);
  const isCompact = maxLength > 34;

  const typeProgress = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const firstWordLength = beforeWords[0] ? beforeWords[0].length : 0;
  const restLength = Math.max(0, beforeSentence.length - firstWordLength);
  const typedChars =
    restLength === 0
      ? beforeSentence.length
      : firstWordLength + Math.round(restLength * typeProgress);

  const entryBlur = interpolate(frame, [0, 6], [6, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showTypingRow = frame < 37;
  const showBeforeScatter = frame >= 37 && frame < 59;
  const showAfterRow = frame >= 59;

  const beforeItems: WordItemState[] = beforeWords.map((word, index) => {
    const key = normalizeWord(word);
    const isShared = key.length > 0 && afterNormalized.has(key);
    const pair = getScatterPair(index, beforeWords.length, 3);

    const delay = index * 2;
    const hop1Start = 37 + delay;
    const hop1End = hop1Start + 8;
    const hop2Start = 46 + delay * 0.6;
    const hop2End = 58;

    const hop1Progress = interpolate(frame, [hop1Start, hop1End], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const hop2Progress = interpolate(frame, [hop2Start, hop2End], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const offsetX =
      frame < hop2Start
        ? interpolate(hop1Progress, [0, 1], [0, pair.hop1X])
        : interpolate(hop2Progress, [0, 1], [pair.hop1X, pair.hop2X]);

    const offsetY =
      frame < hop2Start
        ? interpolate(hop1Progress, [0, 1], [0, pair.hop1Y])
        : interpolate(hop2Progress, [0, 1], [pair.hop1Y, pair.hop2Y]);

    const burstBlur =
      interpolate(
        frame,
        [hop1Start, hop1Start + 2.5, hop1End],
        [0, 6.5, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      ) +
      interpolate(
        frame,
        [hop2Start, hop2Start + 3, hop2End],
        [0, 7, 1.5],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

    const exitFade = isShared
      ? 1
      : interpolate(frame, [53, 59], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

    return {
      text: word,
      offsetX,
      offsetY,
      opacity: exitFade,
      blur: Math.min(10, burstBlur),
      isChanged: false,
    };
  });

  const afterItems: WordItemState[] = afterWords.map((word, index) => {
    const key = normalizeWord(word);
    const sharedOrigin = key ? sharedScatterByWord.get(key) : undefined;
    const isShared = Boolean(sharedOrigin);
    const pair = getScatterPair(index, afterWords.length, 41);

    const startX = sharedOrigin ? sharedOrigin.hop2X : pair.hop2X;
    const startY = sharedOrigin ? sharedOrigin.hop2Y : pair.hop2Y;

    const snapStart = 59 + Math.round((index % 3) * 1.5);
    const snapEnd = snapStart + 10;

    const snapProgress = interpolate(frame, [snapStart, snapEnd], [0, 1], {
      easing: Easing.bezier(0.2, 1, 0.35, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const offsetX = interpolate(snapProgress, [0, 1], [startX, 0]);
    const offsetY = interpolate(snapProgress, [0, 1], [startY, 0]);

    const opacity = isShared
      ? 1
      : interpolate(frame, [58, 63], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

    const snapBlur = interpolate(
      frame,
      [snapStart, snapStart + 2.5, snapEnd],
      [7, 5, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    return {
      text: word,
      offsetX,
      offsetY,
      opacity,
      blur: frame < 72 ? snapBlur : 0,
      isChanged: key.length > 0 && !beforeNormalized.has(key),
    };
  });

  const exitProgress = interpolate(frame, [132, 150], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOffsetX = interpolate(exitProgress, [0, 1], [0, 290]);
  const exitBlurX = interpolate(exitProgress, [0, 1], [0, 28]);
  const exitOpacity = interpolate(frame, [138, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    isCompact,
    typedChars,
    entryBlur,
    showTypingRow,
    showBeforeScatter,
    showAfterRow,
    beforeItems,
    afterItems,
    exitOffsetX,
    exitBlurX,
    exitOpacity,
    isExiting: exitBlurX > 0.3,
  };
}
