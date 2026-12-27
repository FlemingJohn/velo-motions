import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SnapLetterProps } from "./SnapLetter.interface";
import styles from "./SnapLetter.module.css";

export const SnapLetter: React.FC<SnapLetterProps> = ({
  char,
  offsetX,
  offsetY,
  rotate,
  scale,
  opacity,
  blur,
  isKeystoneDropping,
}) => {
  const letterRef = useCssVariables<HTMLSpanElement>({
    "--letter-x": `${offsetX}px`,
    "--letter-y": `${offsetY}px`,
    "--letter-rotate": `${rotate}deg`,
    "--letter-scale": String(scale),
    "--letter-opacity": String(opacity),
    "--letter-blur": `${blur}px`,
  });

  if (char === " ") {
    return <span className={styles.space} />;
  }

  return (
    <span
      ref={letterRef}
      className={`${styles.letter} ${isKeystoneDropping ? styles.keystoneBlur : ""}`}
    >
      {char}
    </span>
  );
};
