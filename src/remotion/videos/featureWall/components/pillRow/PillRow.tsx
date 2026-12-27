import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PillRowProps } from "./PillRow.interface";
import styles from "./PillRow.module.css";

export const PillRow: React.FC<PillRowProps> = ({
  pills,
  offsetX,
  isMuted,
  textColor,
  mutedColor,
  side = "full",
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--row-offset-x": `${offsetX}px`,
    "--pill-text": isMuted ? mutedColor : textColor,
    "--pill-border": isMuted
      ? "rgba(15, 23, 42, 0.18)"
      : "rgba(15, 23, 42, 0.28)",
  });

  const sideClass =
    side === "left"
      ? styles.left
      : side === "right"
        ? styles.right
        : "";

  const pillClass = isMuted ? `${styles.pill} ${styles.muted}` : styles.pill;

  return (
    <div ref={rowRef} className={`${styles.row} ${sideClass}`}>
      {pills.map((pill) => (
        <span key={pill.key} className={pillClass}>
          {pill.visibleText}
        </span>
      ))}
    </div>
  );
};
