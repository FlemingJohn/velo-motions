import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { UserBubbleProps } from "./UserBubble.interface";
import styles from "./UserBubble.module.css";

export const UserBubble: React.FC<UserBubbleProps> = ({
  message,
  textColor,
  cardColor,
  opacity,
  offsetY,
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--bubble-bg": cardColor,
    "--bubble-text": textColor,
    "--bubble-opacity": String(opacity),
    "--bubble-offset-y": `${offsetY}px`,
  });

  return (
    <div ref={rowRef} className={styles.row}>
      <div className={styles.bubble}>{message}</div>
      <div className={styles.avatar}>
        <svg viewBox="0 0 64 64" fill="none" className={styles.avatarIcon}>
          <circle cx="32" cy="24" r="13" fill="#3f3f46" />
          <path
            d="M10 62C10 47 20 40 32 40C44 40 54 47 54 62"
            fill="#3f3f46"
          />
        </svg>
      </div>
    </div>
  );
};
