import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HighlightSweepProps } from "./HighlightSweep.interface";
import styles from "./HighlightSweep.module.css";

export const HighlightSweep: React.FC<HighlightSweepProps> = ({
  inkColor,
  leftPercent,
  widthPercent,
  opacity,
  visible,
}) => {
  const sweepRef = useCssVariables<HTMLSpanElement>({
    "--sweep-color": inkColor,
    "--sweep-left": `${leftPercent}%`,
    "--sweep-width": `${widthPercent}%`,
    "--sweep-opacity": String(opacity),
  });

  if (!visible) {
    return null;
  }

  return <span ref={sweepRef} className={styles.sweep} />;
};
