import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineWordState } from "../../StatRoll.interface";
import type { HeadlineTextProps } from "./HeadlineText.interface";
import styles from "./HeadlineText.module.css";

const HeadlineWord: React.FC<{ state: HeadlineWordState }> = ({ state }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-x": `${state.offsetX}px`,
    "--word-y": `${state.offsetY}px`,
    "--word-opacity": String(state.opacity),
    "--word-blur": `${state.blur}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {state.text}
    </span>
  );
};

export const HeadlineText: React.FC<HeadlineTextProps> = ({ words, color }) => {
  const containerRef = useCssVariables<HTMLSpanElement>({
    "--headline-color": color,
  });

  return (
    <span ref={containerRef} className={styles.container}>
      {words.map((word, index) => (
        <HeadlineWord key={`${word.text}-${index}`} state={word} />
      ))}
    </span>
  );
};
