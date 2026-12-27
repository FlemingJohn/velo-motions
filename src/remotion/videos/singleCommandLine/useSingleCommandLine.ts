import { Easing, interpolate, useCurrentFrame } from "remotion";

export const SINGLE_COMMAND_LINE_DURATION = 48;

const ENTER_END = 5;
const TYPE_END = 33;
const EXIT_START = 44;
const EXIT_END = 48;

function splitCommandPrefix(command: string): {
  prefix: string;
  rest: string;
} {
  const trimmed = command.trim();
  const scopeIndex = trimmed.indexOf(" @");
  if (scopeIndex > 0) {
    return {
      prefix: trimmed.slice(0, scopeIndex),
      rest: trimmed.slice(scopeIndex),
    };
  }

  const firstSpace = trimmed.indexOf(" ");
  if (firstSpace > 0) {
    return {
      prefix: trimmed.slice(0, firstSpace),
      rest: trimmed.slice(firstSpace),
    };
  }

  return {
    prefix: "",
    rest: trimmed,
  };
}

function getCursorOpacity(frame: number): number {
  if (frame < 7) {
    return 1;
  }
  if (frame < 11) {
    return 0.25;
  }
  if (frame < 18) {
    return 1;
  }
  if (frame < 21) {
    return 0.2;
  }
  if (frame < 27) {
    return 1;
  }
  if (frame < 30) {
    return 0.22;
  }
  if (frame < 40) {
    return 1;
  }
  if (frame < 43) {
    return 0.25;
  }
  return 0.85;
}

function getCommandFontSize(length: number): number {
  if (length > 52) {
    return 32;
  }
  if (length > 40) {
    return 38;
  }
  if (length > 26) {
    return 44;
  }
  return 52;
}

export function useSingleCommandLine(command: string) {
  const frame = useCurrentFrame();
  const cleanCommand = command.trim();
  const { prefix, rest } = splitCommandPrefix(cleanCommand);

  const enterProgress = interpolate(frame, [0, ENTER_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const headlineOffsetX = interpolate(enterProgress, [0, 1], [-170, 0]);
  const headlineBlurIn = interpolate(frame, [0, ENTER_END], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineBlurOut = interpolate(frame, [EXIT_START, EXIT_END], [0, 3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineBlurX = headlineBlurIn + headlineBlurOut;

  const pulseScale = interpolate(frame, [33, 36, 41], [1, 1.04, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const commandOffsetX = interpolate(enterProgress, [0, 1], [-120, 0]);
  const commandBlurIn = interpolate(frame, [0, ENTER_END], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const commandBlurOut = interpolate(frame, [EXIT_START, EXIT_END], [0, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const commandBlurX = commandBlurIn + commandBlurOut;

  const initialCount = Math.min(
    cleanCommand.length,
    Math.max(prefix.length + 1, Math.round(cleanCommand.length * 0.24))
  );
  const typeProgress = interpolate(frame, [0, TYPE_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleCount = Math.min(
    cleanCommand.length,
    Math.round(initialCount + (cleanCommand.length - initialCount) * typeProgress)
  );

  const visiblePrefix = prefix.slice(0, Math.min(prefix.length, visibleCount));
  const visibleRest =
    visibleCount > prefix.length
      ? rest.slice(0, visibleCount - prefix.length)
      : "";
  const hiddenTail = cleanCommand.slice(visibleCount);

  const cursorOpacity = getCursorOpacity(frame);
  const commandFontSize = getCommandFontSize(cleanCommand.length);

  const underlineProgress = interpolate(frame, [33, 39], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const exitOpacity = interpolate(frame, [EXIT_START, EXIT_END], [1, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    headlineOffsetX,
    headlineBlurX,
    pulseScale,
    commandOffsetX,
    commandBlurX,
    visiblePrefix,
    visibleRest,
    hiddenTail,
    cursorOpacity,
    commandFontSize,
    underlineProgress,
    exitOpacity,
  };
}
