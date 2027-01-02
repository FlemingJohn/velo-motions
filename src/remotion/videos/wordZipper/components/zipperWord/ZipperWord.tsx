import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ZipperWordProps } from "./ZipperWord.interface";
import styles from "./ZipperWord.module.css";

export const ZipperWord: React.FC<ZipperWordProps> = ({
  word,
  offsetX,
  offsetY,
  opacity,
  inkMix,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-x": `${offsetX.toFixed(2)}px`,
    "--word-y": `${offsetY.toFixed(2)}px`,
    "--word-opacity": opacity.toFixed(4),
    "--word-ink-mix": `${inkMix.toFixed(2)}%`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {word}
    </span>
  );
};
