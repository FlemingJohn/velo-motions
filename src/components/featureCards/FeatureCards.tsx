import React from "react";
import type { FeatureCardsProps } from "./FeatureCards.interface";
import styles from "./FeatureCards.module.css";

const FeatureVisual: React.FC<{ kind: "bars" | "dots" | "globe" }> = ({
  kind,
}) => {
  if (kind === "bars") {
    return (
      <div className={styles.barList}>
        <div className={styles.barRow}>
          <div className={styles.barPrimary} />
        </div>
        <div className={styles.barRow}>
          <div className={styles.barSecond} />
        </div>
        <div className={styles.barRow}>
          <div className={styles.barThird} />
        </div>
      </div>
    );
  }

  if (kind === "dots") {
    return (
      <div className={styles.dotRows}>
        <div className={styles.dotGroup}>
          <span className={`${styles.dot} ${styles.dotBright}`} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={`${styles.dot} ${styles.dotBright}`} />
        </div>
        <div className={styles.dotGroup}>
          <span className={styles.dot} />
          <span className={`${styles.dot} ${styles.dotBright}`} />
          <span className={styles.dot} />
        </div>
      </div>
    );
  }

  return <div className={styles.globe} />;
};

export const FeatureCards: React.FC<FeatureCardsProps> = ({
  heading,
  items,
}) => {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.headingRow}>
        <h2 className={styles.heading}>{heading}</h2>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <article key={item.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.description}</p>
            <div className={styles.visualBox}>
              <FeatureVisual kind={item.visual} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
