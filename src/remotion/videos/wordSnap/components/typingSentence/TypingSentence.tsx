import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TypingSentenceProps } from "./TypingSentence.interface";
import styles from "./TypingSentence.module.css";

export const TypingSentence: React.FC<TypingSentenceProps> = ({
  brand,
  fullText,
  visibleChars,
  blur,
  isCompact,
}) => {
  const wrapperRef = useCssVariables<HTMLDivElement>({
    "--text-color": brand.textColor,
    "--typing-blur": `${blur}px`,
  });

  return (
    <div
      ref={wrapperRef}
      className={`${styles.wrapper} ${isCompact ? styles.compact : ""}`}
    >
      <span className={styles.measure} aria-hidden="true">
        {fullText}
      </span>
      <span className={styles.visible}>{fullText.slice(0, visibleChars)}</span>
    </div>
  );
};
