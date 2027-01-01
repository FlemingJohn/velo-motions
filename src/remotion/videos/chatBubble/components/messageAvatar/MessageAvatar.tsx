import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { MessageAvatarProps } from "./MessageAvatar.interface";
import styles from "./MessageAvatar.module.css";

export const MessageAvatar: React.FC<MessageAvatarProps> = ({
  accentColor,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--avatar-ring": `${accentColor}14`,
  });

  return (
    <div ref={tileRef} className={styles.tile}>
      <svg viewBox="0 0 64 64" fill="none" className={styles.silhouette}>
        <circle cx="32" cy="24" r="12.5" fill="#f7f7f8" />
        <path
          d="M11 61C11 46.5 20.5 39.5 32 39.5C43.5 39.5 53 46.5 53 61"
          fill="#f7f7f8"
        />
      </svg>
    </div>
  );
};
