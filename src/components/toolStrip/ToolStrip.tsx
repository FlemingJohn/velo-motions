import React from "react";
import type { ToolIconName, ToolStripProps } from "./ToolStrip.interface";
import styles from "./ToolStrip.module.css";

const ToolIcon: React.FC<{ icon: ToolIconName }> = ({ icon }) => {
  if (icon === "remotion") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.icon}>
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="3"
          stroke="#9dcd8f"
          strokeWidth="1.5"
        />
        <path
          d="M10 9L15 12L10 15V9Z"
          stroke="#9dcd8f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.icon}>
        <circle cx="12" cy="12" r="9" stroke="#9ca3af" strokeWidth="1.5" />
        <path
          d="M9 16V8L16 17"
          stroke="#f5f5f5"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 8V12"
          stroke="#f5f5f5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.icon}>
        <circle cx="12" cy="12" r="2" fill="#9dcd8f" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          stroke="#9ca3af"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#9ca3af"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#9ca3af"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (icon === "typescript") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.icon}>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="#9ca3af"
          strokeWidth="1.5"
        />
        <path
          d="M7.5 11H12.5M10 11V17"
          stroke="#f5f5f5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M17 12C15.5 11.4 14 12.2 14.3 13.4C14.6 14.4 17.2 14.1 17 15.6C16.8 16.9 14.8 17.1 14 16.4"
          stroke="#9dcd8f"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={styles.icon}>
      <path
        d="M13 2L4.5 13H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
        stroke="#9dcd8f"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const ToolStrip: React.FC<ToolStripProps> = ({ items }) => {
  return (
    <section className={styles.strip}>
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <ToolIcon icon={item.icon} />
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
};
