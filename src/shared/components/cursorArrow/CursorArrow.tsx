import React from "react";
import styles from "./CursorArrow.module.css";

export const CursorArrow: React.FC = () => {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.cursor}>
      <path
        d="M7 4L25 14.5L16.2 17.1L12.8 26L7 4Z"
        fill="#0f172a"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};
