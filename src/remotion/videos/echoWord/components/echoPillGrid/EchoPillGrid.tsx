import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { EchoPillGridProps } from "./EchoPillGrid.interface";
import styles from "./EchoPillGrid.module.css";

export const EchoPillGrid: React.FC<EchoPillGridProps> = ({
  brand,
  word,
  wallScale,
  heroOffsetX,
  heroOpacity,
  heroBlur,
  topRowShift,
  bottomRowShift,
  nearOpacity,
  nearBlur,
  farOpacity,
  farBlur,
}) => {
  const wallRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--text-color": brand.textColor,
    "--wall-scale": String(wallScale),
    "--hero-offset-x": `${heroOffsetX}px`,
    "--hero-opacity": String(heroOpacity),
    "--hero-blur": `${heroBlur}px`,
    "--top-row-shift": `${topRowShift}px`,
    "--bottom-row-shift": `${bottomRowShift}px`,
    "--near-opacity": String(nearOpacity),
    "--near-blur": `${nearBlur}px`,
    "--far-opacity": String(farOpacity),
    "--far-blur": `${farBlur}px`,
  });

  return (
    <div ref={wallRef} className={styles.wall}>
      <div className={`${styles.row} ${styles.topRow}`}>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
      </div>

      <div className={styles.row}>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.heroPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
      </div>

      <div className={`${styles.row} ${styles.bottomRow}`}>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.nearPill}`}>{word}</span>
        <span className={`${styles.pill} ${styles.farPill}`}>{word}</span>
      </div>
    </div>
  );
};
