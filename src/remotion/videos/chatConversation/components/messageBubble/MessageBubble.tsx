import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { SenderAvatar } from "../senderAvatar/SenderAvatar";
import type { MessageBubbleProps } from "./MessageBubble.interface";
import styles from "./MessageBubble.module.css";

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  brand,
  state,
}) => {
  const isRight = state.align === "right";

  const rowRef = useCssVariables<HTMLDivElement>({
    "--msg-x": `${state.x}px`,
    "--msg-y": `${state.y}px`,
    "--msg-width": `${state.width}px`,
    "--msg-z": String(state.zIndex),
    "--msg-opacity": String(state.opacity),
    "--msg-scale": String(state.scale),
    "--msg-blur": `${state.blur}px`,
    "--card-color": brand.cardColor,
    "--sender-color": state.isBrand ? brand.primaryColor : brand.textColor,
    "--body-color": brand.secondaryTextColor,
    "--brand-border": `${brand.primaryColor}33`,
    "--brand-lip": `${brand.primaryColor}40`,
  });

  return (
    <div
      ref={rowRef}
      className={`${styles.row} ${isRight ? styles.rowRight : ""}`}
    >
      <SenderAvatar brand={brand} isBrand={state.isBrand} />
      <div className={`${styles.bubble} ${isRight ? styles.bubbleRight : ""}`}>
        <div className={styles.sender}>{state.sender}</div>
        <div className={styles.body}>{state.text}</div>
      </div>
    </div>
  );
};
