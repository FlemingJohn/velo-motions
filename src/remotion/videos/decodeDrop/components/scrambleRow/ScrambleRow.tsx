import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ScrambleRowProps } from "./ScrambleRow.interface";
import styles from "./ScrambleRow.module.css";

export const ScrambleRow: React.FC<ScrambleRowProps> = ({
  glyphs,
  offsetX,
  offsetY,
  opacity,
  blurX,
  filterId,
  color,
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--glyph-color": color,
    "--row-opacity": String(opacity),
    "--row-x": `${offsetX}px`,
    "--row-y": `${offsetY}px`,
    "--row-filter": blurX > 0.15 ? `url(#${filterId})` : "none",
  });

  if (opacity <= 0.005) {
    return null;
  }

  return (
    <div ref={rowRef} className={styles.row}>
      {glyphs.map((glyph, index) =>
        glyph.isStacked ? (
          <span key={index} className={styles.stacked}>
            <span>{glyph.value}</span>
            <span>{glyph.value === "01" ? "10" : "01"}</span>
          </span>
        ) : (
          <span key={index} className={styles.glyph}>
            {glyph.value}
          </span>
        )
      )}
    </div>
  );
};
