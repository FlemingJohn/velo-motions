import React from "react";
import type { VeloLogoMarkProps } from "./VeloLogoMark.interface";
import styles from "./VeloLogoMark.module.css";

export const VeloLogoMark: React.FC<VeloLogoMarkProps> = ({
  size = "small",
}) => {
  const sizeClass = size === "medium" ? styles.medium : styles.small;

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`${styles.mark} ${sizeClass}`}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="24"
        height="20"
        rx="5"
        stroke="#52525b"
        strokeWidth="1.2"
      />
      <path
        d="M5.5 18.5C9.5 18.5 10.5 9.5 14 9.5C17.5 9.5 18.5 18.5 22.5 11"
        stroke="#9dcd8f"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="11" r="1.8" fill="#9dcd8f" className={styles.dot} />
    </svg>
  );
};
