import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AiChatReplyProps } from "./AiChatReply.interface";
import styles from "./AiChatReply.module.css";
import { ReplyStream } from "./components/replyStream/ReplyStream";
import { UserBubble } from "./components/userBubble/UserBubble";
import { useAiChatReply } from "./useAiChatReply";

export const AiChatReply: React.FC<AiChatReplyProps> = ({
  brand,
  userPrompt,
  replyTitle,
  bullets,
  closingLine,
  followUpMessage,
}) => {
  const motion = useAiChatReply(bullets.length);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--scroll-y": `${motion.scrollOffsetY}px`,
    "--scroll-blur": `${motion.scrollBlur}px`,
  });

  const typedTitle = motion.visibleTitleChars(replyTitle);
  const bulletStates = bullets.map((text, index) =>
    motion.getBulletState(index, text)
  );

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.thread}>
          <UserBubble
            message={userPrompt}
            textColor={brand.textColor}
            cardColor={brand.cardColor}
            opacity={motion.promptOpacity}
            offsetY={motion.promptOffsetY}
          />

          <ReplyStream
            brand={brand}
            title={typedTitle}
            bullets={bulletStates}
            closingLine={closingLine}
            opacity={motion.replyOpacity}
            offsetY={motion.replyOffsetY}
            closingOpacity={motion.closingOpacity}
          />

          <UserBubble
            message={followUpMessage}
            textColor={brand.textColor}
            cardColor={brand.cardColor}
            opacity={motion.followUpOpacity}
            offsetY={motion.followUpOffsetY}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
