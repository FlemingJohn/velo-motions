import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Brand } from "@/shared/types/project";
import type {
  LeadLetterState,
  RestWordState,
} from "./components/expandLine/ExpandLine.interface";

export const SNAP_EXPAND_DURATION = 66;

const SPACE_WIDTH_EM = 0.25;
const TRACKING_EM = -0.02;
const TARGET_LINE_WIDTH_PX = 1480;
const TARGET_LEAD_WIDTH_PX = 1260;
const MAX_LEAD_FONT_HEIGHT_PX = 460;
const MIN_FONT_SIZE_PX = 54;
const MAX_FONT_SIZE_PX = 120;
const MUTED_INK_AMOUNT = 0.34;

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function parseHexColor(input: string): RgbColor | null {
  const clean = input.trim().replace(/^#/, "");
  if (clean.length === 3) {
    const r = Number.parseInt(clean[0] + clean[0], 16);
    const g = Number.parseInt(clean[1] + clean[1], 16);
    const b = Number.parseInt(clean[2] + clean[2], 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
      return null;
    }
    return { r, g, b };
  }
  if (clean.length === 6) {
    const r = Number.parseInt(clean.slice(0, 2), 16);
    const g = Number.parseInt(clean.slice(2, 4), 16);
    const b = Number.parseInt(clean.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
      return null;
    }
    return { r, g, b };
  }
  return null;
}

function toHexChannel(value: number): string {
  return Math.max(0, Math.min(255, Math.round(value)))
    .toString(16)
    .padStart(2, "0");
}

function mixColors(fromColor: string, toColor: string, amount: number): string {
  const clamped = Math.max(0, Math.min(1, amount));
  const fromRgb = parseHexColor(fromColor);
  const toRgb = parseHexColor(toColor);
  if (!fromRgb || !toRgb) {
    return toColor;
  }
  const r = fromRgb.r + (toRgb.r - fromRgb.r) * clamped;
  const g = fromRgb.g + (toRgb.g - fromRgb.g) * clamped;
  const b = fromRgb.b + (toRgb.b - fromRgb.b) * clamped;
  return `#${toHexChannel(r)}${toHexChannel(g)}${toHexChannel(b)}`;
}

function estimateCharWidthEm(char: string): number {
  if (char === " ") {
    return SPACE_WIDTH_EM;
  }
  if (char === "m" || char === "w") {
    return 0.83;
  }
  if (char === "M" || char === "W") {
    return 0.94;
  }
  if ("ilj.,:;!'".includes(char)) {
    return 0.27;
  }
  if ("Iftr".includes(char)) {
    return 0.36;
  }
  if ("sceazvxy".includes(char)) {
    return 0.48;
  }
  if ("onudbpqhkg".includes(char)) {
    return 0.54;
  }
  if (char >= "A" && char <= "Z") {
    return 0.68;
  }
  return 0.53;
}

function estimateTextWidthEm(text: string): number {
  let width = 0;
  for (let index = 0; index < text.length; index += 1) {
    width += estimateCharWidthEm(text[index]);
  }
  if (text.length > 1) {
    width += (text.length - 1) * TRACKING_EM;
  }
  return Math.max(0, width);
}

function splitWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export function useSnapExpand(brand: Brand, leadWord: string, restText: string) {
  const frame = useCurrentFrame();
  const cleanLead = leadWord.trim();
  const restWordTexts = splitWords(restText);

  const leadWidthEm = estimateTextWidthEm(cleanLead);
  const restWordWidthsEm = restWordTexts.map(estimateTextWidthEm);
  const totalWidthEm =
    leadWidthEm +
    restWordWidthsEm.reduce((sum, width) => sum + SPACE_WIDTH_EM + width, 0);

  const fontSize = Math.min(
    MAX_FONT_SIZE_PX,
    Math.max(MIN_FONT_SIZE_PX, TARGET_LINE_WIDTH_PX / Math.max(6, totalWidthEm))
  );

  const widthLimitedScale =
    TARGET_LEAD_WIDTH_PX / Math.max(1, leadWidthEm * fontSize);
  const heightLimitedScale = MAX_LEAD_FONT_HEIGHT_PX / Math.max(1, fontSize);
  const heroScale = Math.min(
    4.1,
    Math.max(1.8, Math.min(widthLimitedScale, heightLimitedScale))
  );

  const mutedInk = mixColors(
    brand.backgroundColor,
    brand.textColor,
    MUTED_INK_AMOUNT
  );

  const leadClipRight = interpolate(frame, [0, 12], [86, -3], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const charList = Array.from(cleanLead);
  const lastCharIndex = Math.max(1, charList.length - 1);
  const leadLetters: LeadLetterState[] = charList.map((char, index) => {
    const startFrame = interpolate(index, [0, lastCharIndex], [-2, 5]);
    const inkProgress = interpolate(frame, [startFrame, startFrame + 5], [0, 1], {
      easing: Easing.out(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      char,
      color: mixColors(mutedInk, brand.textColor, inkProgress),
    };
  });

  const preSnapScale = interpolate(frame, [0, 18], [heroScale * 1.03, heroScale], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const snapProgress = interpolate(frame, [18, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leadScale =
    frame < 18 ? preSnapScale : interpolate(snapProgress, [0, 1], [heroScale, 1]);

  const restShiftEm = (leadScale - 1) * leadWidthEm * 0.5;

  const wordCount = restWordTexts.length;
  let visibleWidthEm = leadWidthEm;

  const restWords: RestWordState[] = restWordTexts.map((text, index) => {
    const ratio = wordCount <= 1 ? 0 : index / (wordCount - 1);
    const startFrame = 22 + Math.pow(ratio, 0.92) * 22;
    const revealDuration = 6;
    const inkDuration = index === 0 ? 7 : 12;

    const revealProgress = interpolate(
      frame,
      [startFrame, startFrame + revealDuration],
      [0, 1],
      {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const inkProgress = interpolate(
      frame,
      [startFrame, startFrame + inkDuration],
      [0, 1],
      {
        easing: Easing.out(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const opacity = interpolate(frame, [startFrame - 0.5, startFrame + 2.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const clipRight = interpolate(revealProgress, [0, 1], [100, -3]);
    const offsetXEm = interpolate(revealProgress, [0, 1], [-0.14, 0]);

    visibleWidthEm +=
      revealProgress * (SPACE_WIDTH_EM + restWordWidthsEm[index]);

    return {
      text,
      color: mixColors(mutedInk, brand.textColor, inkProgress),
      clipRight,
      offsetXEm,
      opacity,
    };
  });

  const lineShiftEm = (totalWidthEm - visibleWidthEm) * 0.5;

  return {
    fontSize,
    leadLetters,
    leadScale,
    leadClipRight,
    lineShiftEm,
    restShiftEm,
    restWords,
  };
}
