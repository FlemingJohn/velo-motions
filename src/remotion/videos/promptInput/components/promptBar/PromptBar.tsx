import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { SparkleMark } from "../sparkleMark/SparkleMark";
import type { PromptBarProps, WheelWordState } from "./PromptBar.interface";
import styles from "./PromptBar.module.css";

const WheelWord: React.FC<{
  item: WheelWordState;
  textColor: string;
}> = ({ item, textColor }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-color": textColor,
    "--word-weight": item.isActive ? "500" : "400",
    "--word-opacity": String(item.opacity),
    "--word-y": `${item.offsetY}px`,
    "--word-scale": String(item.scale),
  });

  return (
    <span ref={wordRef} className={styles.wheelWord}>
      {item.text}
    </span>
  );
};

const SendGlyph: React.FC<{ strokeColor: string }> = ({ strokeColor }) => {
  return (
    <svg className={styles.sendSvg} viewBox="0 0 64 64" fill="none">
      <path
        d="M14 23C14 19 18 17 21.5 18.8L41.8 29.2C45.2 31 45.2 35.8 41.8 37.6L21.5 48C18 49.8 14 47.6 14 43.8V36.8L29.5 33.4L14 30V23Z"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 11C46.8 15.2 48.2 16.6 52.4 17.4C48.2 18.2 46.8 19.6 46 23.8C45.2 19.6 43.8 18.2 39.6 17.4C43.8 16.6 45.2 15.2 46 11Z"
        fill={strokeColor}
      />
      <path
        d="M55 22C55.4 24.1 56.1 24.8 58.2 25.2C56.1 25.6 55.4 26.3 55 28.4C54.6 26.3 53.9 25.6 51.8 25.2C53.9 24.8 54.6 24.1 55 22Z"
        fill={strokeColor}
      />
    </svg>
  );
};

export const PromptBar: React.FC<PromptBarProps> = ({
  visiblePrefix,
  visibleTypedWord,
  caretVisible,
  showWheel,
  wheelItems,
  textColor,
  primaryColor,
  sendActive,
  sendScale,
  sendRingProgress,
  sendRingOpacity,
}) => {
  const barRef = useCssVariables<HTMLDivElement>({
    "--text-color": textColor,
    "--primary-color": primaryColor,
    "--send-scale": String(sendScale),
    "--send-active": String(sendActive),
    "--send-idle-opacity": String(1 - sendActive),
    "--ring-scale": String(1 + sendRingProgress * 0.48),
    "--ring-opacity": String(sendRingOpacity),
  });

  return (
    <div ref={barRef} className={styles.bar}>
      <SparkleMark variant="icon" primaryColor="#6b7280" />

      <div className={styles.textLane}>
        <span className={styles.prefixText}>{visiblePrefix}</span>
        {showWheel ? (
          <span className={styles.wheelAnchor}>
            {wheelItems.map((item) => (
              <WheelWord
                key={item.slotKey}
                item={item}
                textColor={textColor}
              />
            ))}
          </span>
        ) : (
          <>
            {visibleTypedWord ? (
              <span className={styles.typedWord}>{visibleTypedWord}</span>
            ) : null}
            {caretVisible ? (
              <span className={styles.caret} aria-hidden="true" />
            ) : null}
          </>
        )}
      </div>

      <div className={styles.sendSlot}>
        <div className={styles.sendRing} aria-hidden="true" />
        <div className={styles.sendButton}>
          <span className={styles.sendIdle}>
            <SendGlyph strokeColor="#6d727a" />
          </span>
          <span className={styles.sendActive}>
            <SendGlyph strokeColor={primaryColor} />
          </span>
        </div>
      </div>
    </div>
  );
};
