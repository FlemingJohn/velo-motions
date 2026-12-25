import React from "react";
import type { UseCaseGridProps, UseCaseTone } from "./UseCaseGrid.interface";
import styles from "./UseCaseGrid.module.css";

const TONE_CLASS: Record<UseCaseTone, string> = {
  green: styles.green,
  blue: styles.blue,
  red: styles.red,
  purple: styles.purple,
  teal: styles.teal,
  amber: styles.amber,
};

export const UseCaseGrid: React.FC<UseCaseGridProps> = ({
  heading,
  subtitle,
  items,
}) => {
  return (
    <section id="templates" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <div
            key={item.title}
            className={`${styles.row} ${TONE_CLASS[item.tone]}`}
          >
            <div>
              <div className={styles.rowTitle}>{item.title}</div>
              <p className={styles.rowText}>{item.description}</p>
            </div>
            <span className={styles.playMark}>&#9654;</span>
          </div>
        ))}
      </div>
    </section>
  );
};
