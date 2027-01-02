import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TypedLineProps } from "./TypedLine.interface";
import styles from "./TypedLine.module.css";

export const TypedLine: React.FC<TypedLineProps> = ({
  fullText,
  visibleText,
  fontSizePx,
  offsetX,
}) => {
  const lineRef = useCssVariables<HTMLDivElement>({
    "--line-font-size": `${fontSizePx}px`,
    "--line-offset-x": `${offsetX.toFixed(2)}px`,
  });

  return (
    <div ref={lineRef} className={styles.line}>
      <span className={styles.ghost} aria-hidden="true">
        {fullText}
      </span>
      <span className={styles.visible}>{visibleText}</span>
    </div>
  );
};
