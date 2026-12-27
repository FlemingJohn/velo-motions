import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DecodedWordState } from "../../DecodeDrop.interface";
import type { FocusWordProps } from "./FocusWord.interface";
import styles from "./FocusWord.module.css";

interface WordItemProps {
  word: DecodedWordState;
}

const WordItem: React.FC<WordItemProps> = ({ word }) => {
  const itemRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(word.opacity),
    "--word-y": `${word.offsetY}px`,
    "--word-color-mix": String(word.colorMix),
    "--word-max-width": `${word.maxWidthEm}em`,
    "--word-gap": `${word.marginRightEm}em`,
  });

  const slotClass =
    word.isFocus || word.opacity > 0.01
      ? styles.wordSlot
      : `${styles.wordSlot} ${styles.wordSlotCollapsed}`;

  return (
    <span ref={itemRef} className={slotClass}>
      <span className={styles.wordBase}>{word.text}</span>
      <span className={styles.wordCrisp} aria-hidden="true">
        {word.text}
      </span>
    </span>
  );
};

export const FocusWord: React.FC<FocusWordProps> = ({
  words,
  offsetX,
  opacity,
  blurX,
  filterId,
  textColor,
  mutedColor,
}) => {
  const sentenceRef = useCssVariables<HTMLDivElement>({
    "--sentence-x": `${offsetX}px`,
    "--sentence-opacity": String(opacity),
    "--sentence-filter": blurX > 0.15 ? `url(#${filterId})` : "none",
    "--text-color": textColor,
    "--muted-color": mutedColor,
  });

  return (
    <div ref={sentenceRef} className={styles.sentence}>
      {words.map((word, index) => (
        <WordItem key={`${index}-${word.text}`} word={word} />
      ))}
    </div>
  );
};
