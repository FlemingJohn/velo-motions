import React from "react";
import type { SplitShowcaseProps } from "./SplitShowcase.interface";
import styles from "./SplitShowcase.module.css";

export const SplitShowcase: React.FC<SplitShowcaseProps> = ({
  id,
  heading,
  description,
  buttonLabel,
  buttonHref,
  points,
  previewLabel,
  flipped,
}) => {
  const sectionClass = flipped
    ? `${styles.section} ${styles.flipped}`
    : styles.section;

  return (
    <section id={id} className={sectionClass}>
      <div className={styles.textColumn}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.description}>{description}</p>
          <a href={buttonHref} className={styles.button}>
            {buttonLabel}
          </a>
        </div>

        <div className={styles.pointList}>
          {points.map((point) => (
            <div key={point.title} className={styles.point}>
              <div className={styles.pointTitle}>{point.title}</div>
              <p className={styles.pointDetail}>{point.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.visualColumn}>
        <div className={styles.previewCard}>{previewLabel}</div>
      </div>
    </section>
  );
};
