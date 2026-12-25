import React from "react";
import type { PromptBoxProps } from "./PromptBox.interface";
import styles from "./PromptBox.module.css";

export const PromptBox: React.FC<PromptBoxProps> = ({ placeholder, chips }) => {
  return (
    <div className={styles.mosaic}>
      <div className={styles.panel}>
        <p className={styles.promptLine}>{placeholder}</p>
        <div className={styles.bottomRow}>
          <div className={styles.chipList}>
            {chips.map((chip) => (
              <span key={chip} className={styles.chip}>
                {chip}
              </span>
            ))}
          </div>
          <span className={styles.actionDot}>&rarr;</span>
        </div>
      </div>
    </div>
  );
};
