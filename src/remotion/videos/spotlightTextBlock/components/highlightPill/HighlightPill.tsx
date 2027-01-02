import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HighlightPillProps } from "./HighlightPill.interface";
import styles from "./HighlightPill.module.css";

export const HighlightPill: React.FC<HighlightPillProps> = ({
  word,
  offsetY,
  scale,
  tintOpacity,
  shadowOpacity,
}) => {
  const pillRef = useCssVariables<HTMLSpanElement>({
    "--pill-y": `${offsetY}px`,
    "--pill-scale": String(scale),
    "--pill-tint": String(tintOpacity),
    "--pill-shadow": String(shadowOpacity),
  });

  return (
    <span ref={pillRef} className={styles.pill}>
      <span className={styles.tint} aria-hidden="true" />
      <span className={styles.label}>{word}</span>
    </span>
  );
};
