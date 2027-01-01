import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ChatBubbleProps } from "./ChatBubble.interface";
import styles from "./ChatBubble.module.css";
import { MessageAvatar } from "./components/messageAvatar/MessageAvatar";
import { TypingDots } from "./components/typingDots/TypingDots";
import { useChatBubble } from "./useChatBubble";

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  brand,
  senderName,
  timeLabel,
  message,
  statusLabel = "Seen",
}) => {
  const motion = useChatBubble(message);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--card-color": brand.cardColor,
    "--text-color": brand.textColor,
    "--muted-color": brand.secondaryTextColor,
    "--card-scale": String(motion.cardScale),
    "--card-opacity": String(motion.cardOpacity),
    "--card-width": `${motion.cardWidth}px`,
    "--card-height": `${motion.cardHeight}px`,
    "--status-opacity": String(motion.statusOpacity),
    "--status-offset-y": `${motion.statusOffsetY}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.frame}>
          <div className={styles.card}>
            <MessageAvatar accentColor={brand.primaryColor} />
            <div className={styles.body}>
              <div className={styles.header}>
                <span className={styles.sender}>{senderName}</span>
                <span className={styles.time}>{timeLabel}</span>
              </div>
              <div className={styles.contentSlot}>
                <TypingDots
                  dots={motion.dots}
                  groupOpacity={motion.dotsGroupOpacity}
                  color={brand.secondaryTextColor}
                />
                {motion.visibleMessage.length > 0 ? (
                  <div className={styles.message}>{motion.visibleMessage}</div>
                ) : null}
              </div>
            </div>
          </div>
          {statusLabel.trim().length > 0 ? (
            <div className={styles.status}>{statusLabel}</div>
          ) : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
