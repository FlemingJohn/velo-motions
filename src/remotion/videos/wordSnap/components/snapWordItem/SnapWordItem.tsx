import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SnapWordItemProps } from "./SnapWordItem.interface";
import styles from "./SnapWordItem.module.css";

export const SnapWordItem: React.FC<SnapWordItemProps> = ({
  text,
  offsetX,
  offsetY,
  opacity,
  blur,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-x": `${offsetX}px`,
    "--word-y": `${offsetY}px`,
    "--word-opacity": String(opacity),
    "--word-blur": `${blur}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {text}
    </span>
  );
};
