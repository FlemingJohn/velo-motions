import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  ChatMessage,
  PositionedMessageState,
} from "./ChatConversation.interface";

export const CHAT_CONVERSATION_DURATION = 220;

interface SlotRect {
  x: number;
  y: number;
  width: number;
}

const BACK_HERO_SLOTS: SlotRect[] = [
  { x: 240, y: 200, width: 960 },
  { x: 640, y: 550, width: 960 },
];

const BACK_RECEDED_SLOTS: SlotRect[] = [
  { x: 430, y: 58, width: 940 },
  { x: 650, y: 270, width: 920 },
];

const FRONT_SLOTS: SlotRect[] = [
  { x: 185, y: 345, width: 890 },
  { x: 825, y: 545, width: 890 },
  { x: 825, y: 745, width: 890 },
];

export function useChatConversation(messages: ChatMessage[]) {
  const frame = useCurrentFrame();
  const safeMessages = messages.slice(0, 5);
  const hasForeground = safeMessages.length > 2;

  const rackProgress = hasForeground
    ? interpolate(frame, [90, 128], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      })
    : 0;

  const ribbonProgress = interpolate(frame, [42, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const ribbonDashOffset = 1 - ribbonProgress;
  const ribbonOpacity = interpolate(frame, [42, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ribbonBlur = interpolate(rackProgress, [0, 1], [1.5, 6]);

  const items: PositionedMessageState[] = safeMessages.map((msg, index) => {
    const align: "left" | "right" = msg.isBrand ? "right" : "left";

    if (index < 2) {
      const enterStart = index === 0 ? 0 : 10;
      const enterProgress = interpolate(
        frame,
        [enterStart, enterStart + 14],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }
      );

      const hero = BACK_HERO_SLOTS[index];
      const receded = BACK_RECEDED_SLOTS[index];

      const enterY = interpolate(enterProgress, [0, 1], [48, 0]);
      const enterOpacity = interpolate(enterProgress, [0, 0.7, 1], [0, 0.9, 1]);

      const x = interpolate(rackProgress, [0, 1], [hero.x, receded.x]);
      const y =
        interpolate(rackProgress, [0, 1], [hero.y, receded.y]) + enterY;
      const width = interpolate(
        rackProgress,
        [0, 1],
        [hero.width, receded.width]
      );
      const scale = interpolate(
        rackProgress,
        [0, 1],
        [1, index === 0 ? 0.64 : 0.68]
      );
      const blur = interpolate(
        rackProgress,
        [0, 1],
        [0, index === 0 ? 5.5 : 4.8]
      );
      const opacity =
        enterOpacity *
        interpolate(rackProgress, [0, 1], [1, index === 0 ? 0.68 : 0.62]);

      return {
        id: `msg-${index}`,
        sender: msg.sender,
        text: msg.text,
        isBrand: msg.isBrand,
        align,
        x,
        y,
        width,
        scale,
        opacity,
        blur,
        zIndex: index === 0 ? 1 : 2,
      };
    }

    const frontIndex = index - 2;
    const slot = FRONT_SLOTS[frontIndex] ?? FRONT_SLOTS[2];
    const startFrame = frontIndex === 0 ? 92 : frontIndex === 1 ? 98 : 132;
    const endFrame = frontIndex === 2 ? 152 : startFrame + 28;

    const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

    const startX =
      frontIndex === 0
        ? slot.x - 420
        : frontIndex === 1
          ? slot.x + 420
          : slot.x;
    const startY = frontIndex === 2 ? slot.y + 110 : slot.y - 26;
    const startScale = frontIndex === 2 ? 0.94 : 1.32;
    const startBlur = frontIndex === 2 ? 4 : 6;

    const x = interpolate(progress, [0, 1], [startX, slot.x]);
    const y = interpolate(progress, [0, 1], [startY, slot.y]);
    const scale = interpolate(progress, [0, 1], [startScale, 1]);
    const blur = interpolate(progress, [0, 0.72, 1], [startBlur, 0.8, 0]);
    const opacity = interpolate(frame, [startFrame, startFrame + 7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      id: `msg-${index}`,
      sender: msg.sender,
      text: msg.text,
      isBrand: msg.isBrand,
      align,
      x,
      y,
      width: slot.width,
      scale,
      opacity,
      blur,
      zIndex: 4 + frontIndex,
    };
  });

  const exitProgress = interpolate(
    frame,
    [194, CHAT_CONVERSATION_DURATION],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const cameraScale = interpolate(exitProgress, [0, 1], [1, 0.82]);
  const cameraBlur = interpolate(exitProgress, [0, 1], [0, 6]);
  const cameraOpacity = interpolate(exitProgress, [0, 0.45, 1], [1, 0.92, 0]);

  return {
    items,
    ribbonDashOffset,
    ribbonOpacity,
    ribbonBlur,
    cameraScale,
    cameraBlur,
    cameraOpacity,
  };
}
