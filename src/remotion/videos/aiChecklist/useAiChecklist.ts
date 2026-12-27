import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { ChecklistStep } from "./AiChecklist.interface";
import type { ChecklistRowState } from "./components/checklistRow/ChecklistRow.interface";
import type { SummaryWordState } from "./components/checklistSummary/ChecklistSummary.interface";

export const AI_CHECKLIST_DURATION = 135;

const FIRST_ROW_FRAME = 9;
const COLLAPSE_START = 84;
const COLLAPSE_END = 98;
const SUMMARY_START = 93;
const SUMMARY_END = 104;
const MAX_VISIBLE_STEPS = 6;
const CHECK_DASH_LENGTH = 36;

function splitDetail(detail?: string): { left: string; right: string; hasArrow: boolean } {
  if (!detail) {
    return { left: "", right: "", hasArrow: false };
  }
  const normalized = detail.replace("->", "→");
  const arrowIndex = normalized.indexOf("→");
  if (arrowIndex === -1) {
    return { left: normalized.trim(), right: "", hasArrow: false };
  }
  return {
    left: normalized.slice(0, arrowIndex).trim(),
    right: normalized.slice(arrowIndex + 1).trim(),
    hasArrow: true,
  };
}

export function useAiChecklist(steps: ChecklistStep[], summaryText: string) {
  const frame = useCurrentFrame();
  const visibleSteps = steps.slice(0, MAX_VISIBLE_STEPS);
  const stepCount = visibleSteps.length;
  const rowPitch = Math.min(126, Math.max(106, Math.floor(720 / Math.max(1, stepCount))));
  const connectorHeight = Math.max(18, rowPitch - 68);
  const stepInterval = Math.min(11, Math.max(8, Math.floor(54 / Math.max(1, stepCount))));

  const collapseProgress = interpolate(frame, [COLLAPSE_START, COLLAPSE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const collapseBlurPeak = interpolate(
    frame,
    [COLLAPSE_START, COLLAPSE_START + 6, COLLAPSE_END + 1],
    [0, 9.5, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }
  );

  const logoY = interpolate(collapseProgress, [0, 1], [0, 390]);
  const logoX = interpolate(collapseProgress, [0, 1], [0, 62]);
  const logoScale = interpolate(collapseProgress, [0, 1], [1, 1.18]);
  const logoBlur = collapseBlurPeak * 0.45;

  const headerY = interpolate(collapseProgress, [0, 1], [0, 260]);
  const headerOpacity = interpolate(frame, [COLLAPSE_START, COLLAPSE_START + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  const headerBlur = interpolate(
    frame,
    [COLLAPSE_START, COLLAPSE_START + 7],
    [0, 10],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const rows: ChecklistRowState[] = visibleSteps.map((step, index) => {
    const enterStart = FIRST_ROW_FRAME + index * stepInterval;
    const checkStart = enterStart + 4;
    const detailStart = enterStart + 3;
    const arrowStart = enterStart + 6;
    const badgeStart = enterStart + 1;

    const enterProgress = interpolate(frame, [enterStart, enterStart + 5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const checkFill = interpolate(frame, [checkStart, checkStart + 3.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const checkDashOffset = interpolate(
      frame,
      [checkStart + 0.5, checkStart + 4],
      [CHECK_DASH_LENGTH, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );

    const detailLeftOpacity = interpolate(
      frame,
      [detailStart, detailStart + 4],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const detailRightOpacity = interpolate(
      frame,
      [arrowStart, arrowStart + 4],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const badgeFill = interpolate(frame, [badgeStart + 2, badgeStart + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const connectorProgress =
      index < stepCount - 1
        ? interpolate(
            frame,
            [enterStart + 5, enterStart + stepInterval],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.quad),
            }
          )
        : 0;

    const reverseOrder = stepCount - 1 - index;
    const rowExitStart = COLLAPSE_START + reverseOrder * 1.1;
    const rowExitOpacity = interpolate(
      frame,
      [rowExitStart, rowExitStart + 7],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.quad),
      }
    );
    const rowExitBlur = interpolate(
      frame,
      [rowExitStart, rowExitStart + 6],
      [0, 11],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    const rowCollapseY =
      collapseProgress * (160 - index * (rowPitch * 0.48));
    const entryOffsetY = interpolate(enterProgress, [0, 1], [14, 0]);
    const titleDarkness = interpolate(checkFill, [0, 1], [0.42, 1]);
    const detail = splitDetail(step.detail);

    return {
      index,
      title: step.title,
      detailLeft: detail.left,
      detailRight: detail.right,
      hasArrow: detail.hasArrow,
      badge: step.badge,
      topPx: index * rowPitch,
      connectorHeightPx: connectorHeight,
      connectorScaleY: connectorProgress,
      showConnector: index < stepCount - 1,
      opacity: enterProgress * rowExitOpacity,
      offsetY: entryOffsetY + rowCollapseY,
      blurPx: rowExitBlur,
      titleOpacity: titleDarkness,
      checkFill,
      checkDashOffset,
      detailLeftOpacity,
      detailRightOpacity,
      badgeFill,
    };
  });

  const rawWords = summaryText.trim().split(/\s+/).filter(Boolean);
  const wordCount = Math.max(1, rawWords.length);
  const summaryWords: SummaryWordState[] = rawWords.map((word, index) => {
    const start =
      SUMMARY_START + (index / wordCount) * (SUMMARY_END - SUMMARY_START - 2);
    const wordOpacity = interpolate(frame, [start, start + 3.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    const wordY = interpolate(frame, [start, start + 4], [8, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const wordBlur = interpolate(frame, [start, start + 3.5], [4, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      word,
      opacity: wordOpacity,
      offsetY: wordY,
      blurPx: wordBlur,
    };
  });

  return {
    logoX,
    logoY,
    logoScale,
    logoBlur,
    headerY,
    headerOpacity,
    headerBlur,
    rows,
    summaryWords,
    showSummary: frame >= SUMMARY_START - 1,
  };
}
