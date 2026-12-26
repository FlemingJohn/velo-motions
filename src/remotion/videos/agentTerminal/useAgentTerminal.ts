import { Easing, interpolate, useCurrentFrame } from "remotion";

const WINDOW_ENTER_END = 6;
const COMMAND_START_FRAME = 2;
const COMMAND_END_FRAME = 28;
const CURSOR_HIDE_FRAME = 31;
const STREAM_START_FRAME = 36;
const STREAM_END_FRAME = 67;
const SCROLL_START_FRAME = 41;
const SCROLL_END_FRAME = 74;

const VISIBLE_VIEWPORT_HEIGHT = 620;
const LINE_ROW_HEIGHT = 54;
const ITEM_GAP = 36;
const CHARS_PER_ROW = 64;
const SCROLL_BOTTOM_BREATHING_ROOM = 44;

function estimateTotalHeight(command: string, outputLines: string[]): number {
  const commandRows = Math.max(1, Math.ceil((command.length + 4) / CHARS_PER_ROW));
  let totalHeight = commandRows * LINE_ROW_HEIGHT;

  for (const line of outputLines) {
    const trimmedLength = line.length;
    const rows =
      trimmedLength === 0 ? 1 : Math.max(1, Math.ceil(trimmedLength / CHARS_PER_ROW));
    totalHeight += ITEM_GAP + rows * LINE_ROW_HEIGHT;
  }

  return totalHeight;
}

export function useAgentTerminal(command: string, outputLines: string[]) {
  const frame = useCurrentFrame();

  const enterProgress = interpolate(frame, [0, WINDOW_ENTER_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const windowScale = interpolate(enterProgress, [0, 1], [0.94, 1]);
  const windowOpacity = interpolate(enterProgress, [0, 1], [0.82, 1]);
  const windowBlur = interpolate(enterProgress, [0, 1], [2.4, 0]);

  const promptSymbol = frame < 2 ? ">" : "> >";

  const commandProgress = interpolate(
    frame,
    [COMMAND_START_FRAME, COMMAND_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const visibleCommandCount = Math.round(command.length * commandProgress);
  const visibleCommand = command.slice(0, visibleCommandCount);

  const cursorOpacity = frame < CURSOR_HIDE_FRAME ? 1 : 0;

  const totalOutputChars = outputLines.reduce(
    (sum, line) => sum + line.length,
    0
  );
  const streamProgress = interpolate(
    frame,
    [STREAM_START_FRAME, STREAM_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const targetChars = Math.round(totalOutputChars * streamProgress);

  let remainingChars = targetChars;
  const visibleLines: string[] = [];

  if (frame >= STREAM_START_FRAME) {
    for (const line of outputLines) {
      if (line.length === 0) {
        if (remainingChars > 0) {
          visibleLines.push("");
        }
        continue;
      }

      if (remainingChars <= 0) {
        break;
      }

      const sliceLength = Math.min(line.length, remainingChars);
      visibleLines.push(line.slice(0, sliceLength));
      remainingChars -= sliceLength;
    }
  }

  const totalContentHeight = estimateTotalHeight(command, outputLines);
  const maxScroll = Math.max(
    0,
    totalContentHeight - VISIBLE_VIEWPORT_HEIGHT + SCROLL_BOTTOM_BREATHING_ROOM
  );

  const scrollProgress = interpolate(
    frame,
    [SCROLL_START_FRAME, SCROLL_END_FRAME],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const scrollOffsetY =
    maxScroll > 0 ? interpolate(scrollProgress, [0, 1], [0, -maxScroll]) : 0;

  return {
    windowScale,
    windowOpacity,
    windowBlur,
    promptSymbol,
    visibleCommand,
    cursorOpacity,
    visibleLines,
    scrollOffsetY,
  };
}
