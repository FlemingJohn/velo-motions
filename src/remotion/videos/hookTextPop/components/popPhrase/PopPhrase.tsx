import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PopPhraseProps, PopWordProps } from "./PopPhrase.interface";
import styles from "./PopPhrase.module.css";

const PopWord: React.FC<PopWordProps> = ({
  text,
  offsetY,
  scale,
  opacity,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-y": `${offsetY.toFixed(2)}px`,
    "--word-scale": scale.toFixed(4),
    "--word-opacity": opacity.toFixed(4),
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {text}
    </span>
  );
};

export const PopPhrase: React.FC<PopPhraseProps> = ({ words, hasLead }) => {
  if (words.length === 0) {
    return null;
  }

  const phraseClass = hasLead
    ? `${styles.phrase} ${styles.phraseAfterLead}`
    : styles.phrase;

  return (
    <span className={phraseClass}>
      {words.map((word, index) => (
        <PopWord
          key={`${index}-${word.text}`}
          text={word.text}
          offsetY={word.offsetY}
          scale={word.scale}
          opacity={word.opacity}
        />
      ))}
    </span>
  );
};
