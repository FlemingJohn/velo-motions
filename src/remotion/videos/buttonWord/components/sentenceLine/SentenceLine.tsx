import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type {
  PrefixWordState,
  SentenceLineProps,
} from "./SentenceLine.interface";
import styles from "./SentenceLine.module.css";

const PrefixWord: React.FC<{ state: PrefixWordState }> = ({ state }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(state.opacity),
    "--word-y": `${state.offsetY}px`,
  });

  return (
    <span ref={wordRef} className={styles.prefixWord}>
      {state.word}
    </span>
  );
};

export const SentenceLine: React.FC<SentenceLineProps> = ({
  prefixWords,
  buttonWord,
  afterWord,
  textColor,
  primaryColor,
  buttonOpacity,
  buttonScale,
  buttonActive,
  afterOpacity,
  rippleProgress,
  rippleOpacity,
}) => {
  const anchorRef = useCssVariables<HTMLDivElement>({
    "--text-color": textColor,
    "--primary-color": primaryColor,
    "--button-opacity": String(buttonOpacity),
    "--button-scale": String(buttonScale),
    "--button-active": String(buttonActive),
    "--after-opacity": String(afterOpacity),
    "--ripple-scale": String(1 + rippleProgress * 0.22),
    "--ripple-opacity": String(rippleOpacity),
  });

  return (
    <div ref={anchorRef} className={styles.anchor}>
      <span className={styles.beforeGroup}>
        {prefixWords.map((state, index) => (
          <PrefixWord key={`${index}-${state.word}`} state={state} />
        ))}
      </span>

      <span className={styles.buttonSlot}>
        <span className={styles.buttonRipple} aria-hidden="true" />
        <span className={styles.buttonPill}>
          <span className={styles.buttonActiveFill} aria-hidden="true" />
          <span className={styles.buttonLabel}>{buttonWord.trim()}</span>
        </span>
      </span>

      {afterWord?.trim() ? (
        <span className={styles.afterWord}>{afterWord.trim()}</span>
      ) : null}
    </div>
  );
};
