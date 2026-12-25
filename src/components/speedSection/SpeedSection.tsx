import React from "react";
import type { SpeedSectionProps } from "./SpeedSection.interface";
import styles from "./SpeedSection.module.css";

export const SpeedSection: React.FC<SpeedSectionProps> = ({
  heading,
  description,
  buttonLabel,
  buttonHref,
  statValue,
  statLabel,
  points,
}) => {
  return (
    <section id="speed" className={styles.section}>
      <div className={styles.topRow}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.description}>{description}</p>
          <a href={buttonHref} className={styles.button}>
            {buttonLabel}
          </a>
        </div>

        <div className={styles.statBox}>
          <div className={styles.statValue}>{statValue}</div>
          <div className={styles.statLabel}>{statLabel}</div>
        </div>
      </div>

      <svg viewBox="0 0 800 170" className={styles.chart} fill="none">
        <path
          d="M20 148 Q160 40 380 28 T780 20"
          stroke="#9dcd8f"
          strokeWidth="3"
        />
        <path
          d="M20 148 Q260 112 460 88 T780 68"
          stroke="#52525b"
          strokeWidth="2"
        />
        <line
          x1="20"
          y1="150"
          x2="780"
          y2="150"
          stroke="#2c2c2c"
          strokeWidth="1"
        />
      </svg>

      <div className={styles.pointGrid}>
        {points.map((point) => (
          <div key={point.title}>
            <div className={styles.pointTitle}>{point.title}</div>
            <p className={styles.pointDetail}>{point.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
