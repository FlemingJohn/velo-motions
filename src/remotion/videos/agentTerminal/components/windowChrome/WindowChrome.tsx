import React from "react";
import type { WindowChromeProps } from "./WindowChrome.interface";
import styles from "./WindowChrome.module.css";

export const WindowChrome: React.FC<WindowChromeProps> = ({ windowTitle }) => {
  return (
    <div className={styles.chrome}>
      <div className={styles.controls}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
      <div className={styles.title}>{windowTitle}</div>
      <div className={styles.iconSlot}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.codeIcon}
        >
          <path d="M8.5 7.5L4 12L8.5 16.5" />
          <path d="M15.5 7.5L20 12L15.5 16.5" />
          <path d="M13.5 5.5L10.5 18.5" />
        </svg>
      </div>
    </div>
  );
};
