import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CommandBoxProps } from "./CommandBox.interface";
import styles from "./CommandBox.module.css";

export const CommandBox: React.FC<CommandBoxProps> = ({
  visiblePrefix,
  visibleRest,
  hiddenTail,
  cursorOpacity,
  fontSizePx,
  offsetX,
  opacity,
  blurX,
  underlineProgress,
  filterId,
  textColor,
  mutedColor,
  accentColor,
}) => {
  const ref = useCssVariables<HTMLDivElement>({
    "--cmd-size": `${fontSizePx}px`,
    "--cmd-x": `${offsetX}px`,
    "--cmd-opacity": String(opacity),
    "--cmd-filter": blurX > 0.15 ? `url(#${filterId})` : "none",
    "--cmd-text": textColor,
    "--cmd-muted": mutedColor,
    "--cmd-accent": accentColor,
    "--cursor-opacity": String(cursorOpacity),
    "--underline-scale": String(underlineProgress),
    "--underline-opacity": underlineProgress > 0.01 ? "0.75" : "0",
  });

  return (
    <div ref={ref} className={styles.wrapper}>
      <div className={styles.line}>
        <span className={styles.prefix}>{visiblePrefix}</span>
        <span className={styles.rest}>{visibleRest}</span>
        <span className={styles.cursor} />
        {hiddenTail ? (
          <span className={styles.tailPlaceholder} aria-hidden="true">
            {hiddenTail}
          </span>
        ) : null}
      </div>
      <div className={styles.underline} />
    </div>
  );
};
