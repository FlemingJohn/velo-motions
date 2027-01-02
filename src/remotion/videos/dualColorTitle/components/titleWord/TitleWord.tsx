import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TitleWordProps } from "./TitleWord.interface";
import styles from "./TitleWord.module.css";

export const TitleWord: React.FC<TitleWordProps> = ({
  text,
  role,
  offsetY,
  opacity,
  colorMix,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-y": `${offsetY.toFixed(2)}px`,
    "--word-opacity": opacity.toFixed(3),
    "--word-mix": `${(colorMix * 100).toFixed(1)}%`,
  });

  const roleClass = role === "lead" ? styles.lead : styles.accent;

  return (
    <span ref={wordRef} className={`${styles.word} ${roleClass}`}>
      {text}
    </span>
  );
};
