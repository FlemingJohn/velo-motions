import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TypingSentenceProps } from "./TypingSentence.interface";
import styles from "./TypingSentence.module.css";

export const TypingSentence: React.FC<TypingSentenceProps> = ({
  text,
  inkColor,
  caretVisible,
  caretScaleY,
}) => {
  const wrapRef = useCssVariables<HTMLSpanElement>({
    "--ink-color": inkColor,
    "--caret-scale-y": String(caretScaleY),
  });

  return (
    <span ref={wrapRef} className={styles.wrap}>
      {text ? <span className={styles.text}>{text}</span> : null}
      {caretVisible ? <span className={styles.caret} /> : null}
    </span>
  );
};
