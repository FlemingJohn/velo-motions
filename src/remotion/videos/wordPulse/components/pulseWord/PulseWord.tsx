import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PulseWordProps } from "./PulseWord.interface";
import styles from "./PulseWord.module.css";

export const PulseWord: React.FC<PulseWordProps> = ({
  word,
  fontSizePx,
  scale,
  blurPx,
  opacity,
  inkGradient,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-size": `${fontSizePx}px`,
    "--word-scale": String(scale),
    "--word-blur": `${blurPx}px`,
    "--word-opacity": String(opacity),
    "--ink-gradient": inkGradient,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {word}
    </span>
  );
};
