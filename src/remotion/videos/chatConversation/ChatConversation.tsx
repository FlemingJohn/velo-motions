import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ChatConversationProps } from "./ChatConversation.interface";
import styles from "./ChatConversation.module.css";
import { MessageBubble } from "./components/messageBubble/MessageBubble";
import { useChatConversation } from "./useChatConversation";

const RIBBON_PATH_D =
  "M 840 -90 C 980 120, 1060 280, 920 420 C 760 560, 290 500, 340 720 C 385 905, 890 885, 1010 1160";

export const ChatConversation: React.FC<ChatConversationProps> = ({
  brand,
  messages,
}) => {
  const motion = useChatConversation(messages);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--camera-scale": String(motion.cameraScale),
    "--camera-opacity": String(motion.cameraOpacity),
    "--camera-blur": `${motion.cameraBlur}px`,
    "--ribbon-color": `${brand.primaryColor}26`,
    "--ribbon-opacity": String(motion.ribbonOpacity),
    "--ribbon-blur": `${motion.ribbonBlur}px`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.camera}>
          <svg
            className={styles.ribbonSvg}
            viewBox="0 0 1920 1080"
            aria-hidden="true"
          >
            <path
              className={styles.ribbonPath}
              d={RIBBON_PATH_D}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={motion.ribbonDashOffset}
            />
          </svg>
          {motion.items.map((item) => (
            <MessageBubble key={item.id} brand={brand} state={item} />
          ))}
        </div>
      </AbsoluteFill>
    </div>
  );
};
